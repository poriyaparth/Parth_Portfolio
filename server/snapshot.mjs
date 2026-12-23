import { writeFile } from 'node:fs/promises'
import { profile } from '../src/data.ts'
import { leetcodeActivity, recent } from './activity.mjs'

const [practice, events] = await Promise.all([leetcodeActivity(), recent()])
const snapshot = {
  username: profile.username,
  asOf: new Date().toISOString().slice(0, 10),
  practice,
  events,
}
await writeFile('public/activity.json', JSON.stringify(snapshot))
