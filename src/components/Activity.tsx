import { useEffect, useState, useRef } from 'react'
import { BookMarked } from 'lucide-react'
import { External, Title } from './Sections'
import { github, leetcode, profile, projects } from '../data'

import { LeetCodeCalendar, type Practice } from './LeetCodeCalendar'

interface Feed {
  asOf?: string
  practice: Practice | null
  events:
    | {
        id: string
        action: string
        count: number
        repo: string
        date: string
      }[]
    | null
}

async function loadFeed(update: (feed: Feed) => void) {
  const empty: Feed = { practice: null, events: null }
  const request = async (url: string) => {
    const response = await fetch(url, { signal: AbortSignal.timeout(9000) })
    if (!response.ok) throw new Error('Activity unavailable')
    return response.json()
  }
  const live: Promise<Feed> = request('/api/activity').catch(() => empty)
  const snapshot = await request('/activity.json').catch(() => null)
  const fallback: Feed = {
    practice:
      snapshot?.practice?.username === profile.leetcodeUsername
        ? snapshot.practice
        : null,
    events: snapshot?.username === profile.username ? snapshot.events : null,
    asOf: snapshot?.asOf,
  }
  if (fallback.asOf) update(fallback)
  const current = await live
  update({
    practice:
      current.practice?.username === profile.leetcodeUsername
        ? current.practice
        : fallback.practice,
    events: current.events ?? fallback.events,
    asOf: current.events ? undefined : fallback.asOf,
  })
}

export default function Activity() {
  const section = useRef<HTMLElement>(null)
  const [data, setData] = useState<Feed>()
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        loadFeed(setData)
      },
      { rootMargin: '600px' },
    )
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <section id="activity" ref={section}>
      <div className="wrap section">
        <div className="flex justify-between items-end flex-wrap gap-5">
          <Title label="06 / LeetCode &amp; GitHub">
            Beyond the Interface.
          </Title>
          <External href={leetcode}>
            LeetCode · {profile.leetcodeUsername}
          </External>
        </div>
        <div className="calendar">
          {!data ? (
            <p role="status">Loading LeetCode activity…</p>
          ) : data.practice ? (
            <LeetCodeCalendar practice={data.practice} />
          ) : (
            <External href={leetcode}>
              View submission calendar on LeetCode
            </External>
          )}
        </div>
        <div className="activitygrid grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="micro">Repository highlights</h3>
            <div className="flex flex-wrap gap-5">
              {projects
                .filter((p) => p.repo)
                .map((p) => (
                  <External key={p.name} href={p.repo}>
                    <BookMarked size={16} />
                    {p.name}
                  </External>
                ))}
            </div>
            <p>
              My programming interests include data structures, API design and
              full-stack applications for education and commerce.
            </p>
          </div>
          <div>
            <h3 className="micro">
              Recent GitHub activity{data?.asOf && ' · ' + data.asOf}
            </h3>
            {data &&
              (!data.events ? (
                <External href={github}>Check activity on GitHub</External>
              ) : data.events.length ? (
                <ul>
                  {data.events.map((event) => (
                    <li key={event.id}>
                      <time className="micro" dateTime={event.date}>
                        {event.date}
                      </time>
                      {event.action}{' '}
                      <a
                        href={'https://github.com/' + event.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {event.repo.split('/')[1]}
                      </a>
                      {event.count > 1 && ' × ' + event.count}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No recent public events on GitHub.</p>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
