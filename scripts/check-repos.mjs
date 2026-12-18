import fs from 'node:fs'
import path from 'node:path'

const PROJECTS_FILE = path.resolve('src/components/projects.jsx')
const OUTPUT_FILE = path.resolve('public/repo-status.json')
const TIMEOUT_MS = 10000

function extractRepoUrls(source) {
  const regex = /https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/g
  const matches = source.match(regex) || []
  return [...new Set(matches.map((url) => url.replace(/\/+$/, '')))]
}

function toRepoKey(url) {
  const match = url.match(/github\.com\/([^/]+\/[^/?#]+)/i)
  return match ? match[1].toLowerCase() : null
}

async function checkRepoVisibility(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'portfolio-repo-status-checker' }
    })
    if (res.status === 200) return 'public'
    if (res.status === 404 || res.status === 403 || res.status === 451) return 'private'
    return null
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function main() {
  const source = fs.readFileSync(PROJECTS_FILE, 'utf8')
  const urls = extractRepoUrls(source)

  let existing = { updatedAt: null, repos: {} }
  if (fs.existsSync(OUTPUT_FILE)) {
    try {
      existing = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'))
    } catch {
      existing = { updatedAt: null, repos: {} }
    }
  }

  const prevRepos = existing.repos || {}
  const repos = {}
  let checkedCount = 0
  let privateCount = 0
  let changed = Object.keys(prevRepos).length !== urls.length

  for (const url of urls) {
    const key = toRepoKey(url)
    if (!key) continue

    const status = await checkRepoVisibility(url)
    if (status) {
      checkedCount += 1
      repos[key] = status
      if (prevRepos[key] !== status) {
        changed = true
      }
      if (status === 'private') privateCount += 1
      console.log(`[${status.toUpperCase()}] ${key}`)
    } else if (prevRepos[key]) {
      repos[key] = prevRepos[key]
      console.log(`[SKIP] ${key} (kept previous: ${prevRepos[key]})`)
    } else {
      console.log(`[SKIP] ${key} (unknown)`)
    }
  }

  // Only update file if at least one repo was verified and status changed (or file didn't exist)
  if (checkedCount > 0 && (changed || !fs.existsSync(OUTPUT_FILE))) {
    const payload = {
      updatedAt: new Date().toISOString(),
      repos
    }
    fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true })
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8')
    console.log(`\nUpdated ${OUTPUT_FILE} (${checkedCount} checked, ${privateCount} private).`)
  } else {
    console.log(`\nNo changes (${checkedCount} checked, ${privateCount} private).`)
  }
}

main().catch((err) => {
  console.error('Repo check failed gracefully:', err.message)
  process.exit(0)
})
