import { profile, leetcode } from '../src/data.ts'

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(6500) })
  if (!response.ok) throw new Error('Activity source unavailable')
  return response
}

// Read only the public profile fields needed for the calendar. Keep solved
// problems (lifetime) separate from submissions (each attempt in the last year).
export function parseLeetCode(html, username) {
  const content = html.match(
    /<script\b[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/,
  )?.[1]
  if (!content) throw new Error('LeetCode profile unavailable')
  const queries = JSON.parse(content).props.pageProps.dehydratedState.queries
  function find(name) {
    const query = queries.find(
      ({ queryKey: [key, input] }) =>
        key === name && (input?.username ?? input?.userSlug) === username,
    )
    if (!query?.state?.data) throw new Error('Missing profile data')
    return query.state
  }
  const progress = find('userProfileUserQuestionProgressV2').data
    .userProfileUserQuestionProgressV2
  const state = find('userProfileCalendar')
  const calendar = state.data.matchedUser.userCalendar
  function count(value) {
    if (!Number.isSafeInteger(value) || value < 0)
      throw new Error('Invalid activity count')
    return value
  }
  const [easy, medium, hard] = ['EASY', 'MEDIUM', 'HARD'].map((level) =>
    count(
      progress.numAcceptedQuestions.find((q) => q.difficulty === level)?.count,
    ),
  )
  const submissions = JSON.parse(calendar.submissionCalendar)
  if (
    !submissions ||
    Array.isArray(submissions) ||
    typeof submissions !== 'object'
  )
    throw new Error('Missing submission calendar')
  const dayMs = 86400000
  const end = Math.floor(count(state.dataUpdatedAt) / dayMs) * dayMs
  const days = Array.from({ length: 365 }, (_, i) => {
    const time = end - (364 - i) * dayMs
    return {
      date: new Date(time).toISOString().slice(0, 10),
      count: count(submissions[time / 1000] ?? 0),
    }
  })
  if (calendar.totalActiveDays > 0 && !days.some((d) => d.count))
    throw new Error('Invalid submission timestamps')
  return {
    username,
    easy,
    medium,
    hard,
    longestStreak: count(calendar.allTimeMaxStreak),
    days,
  }
}

export async function leetcodeActivity() {
  const response = await get(leetcode)
  return parseLeetCode(await response.text(), profile.leetcodeUsername)
}
const labels = {
  PushEvent: 'Pushed to',
  CreateEvent: 'Created a ref in',
  PullRequestEvent: 'Pull request in',
  IssuesEvent: 'Issue in',
  ForkEvent: 'Forked',
  WatchEvent: 'Starred',
  IssueCommentEvent: 'Commented on',
  ReleaseEvent: 'Released in',
}
export async function recent() {
  const r = await get(
    'https://api.github.com/users/' + profile.username + '/events/public',
  )
  const events = await r.json()
  const entries = new Map()
  for (const e of events) {
    const date = e.created_at.slice(0, 10),
      repo = e.repo.name
    const key = [repo, e.type, date].join('/')
    const entry = entries.get(key) || {
      id: e.id,
      repo,
      action: labels[e.type] || 'Activity in',
      date,
      count: 0,
    }
    entry.count++
    entries.set(key, entry)
  }
  return [...entries.values()].slice(0, 3)
}
let expires = 0,
  cached
export async function activity(_req, res) {
  if (!cached || Date.now() > expires) {
    expires = Date.now() + 900_000
    cached = Promise.all([
      leetcodeActivity().catch(() => null),
      recent().catch(() => null),
    ])
  }
  const [practice, events] = await cached
  if (!practice || !events) expires = Math.min(expires, Date.now() + 60_000)
  res.setHeader('Content-Type', 'application/json')
  res.setHeader(
    'Cache-Control',
    practice && events
      ? 'public, max-age=0, s-maxage=900, stale-while-revalidate=300'
      : 'no-store',
  )
  res.end(JSON.stringify({ practice, events }))
}
