// API: Full-text search across all watched folders
import { NextResponse } from 'next/server'
import { execSync } from 'child_process'
import { PATHS } from '@/lib/paths'

interface SearchResult {
  file: string
  line: number
  preview: string
  folder: string
}

const SEARCH_PATHS = [
  { path: PATHS.clawdWorkspace, label: 'Clawd Workspace' },
  { path: PATHS.clawdSync, label: 'Clawd Sync' },
  { path: PATHS.obsidian, label: 'Obsidian' },
  { path: PATHS.onedriveProjects, label: 'OneDrive Projects' },
  { path: PATHS.onedriveHelix, label: 'OneDrive Helix' },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.trim()

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [], error: 'Query too short' })
  }

  const results: SearchResult[] = []

  for (const folder of SEARCH_PATHS) {
    try {
      const raw = execSync(
        `grep -r --include="*.md" --include="*.txt" --include="*.json" -l -i "${query.replace(/"/g, '')}" "${folder.path}" 2>/dev/null | head -20`,
        { encoding: 'utf8', timeout: 10000 }
      ).trim()

      if (!raw) continue

      const files = raw.split('\n').filter(Boolean)
      for (const file of files) {
        try {
          const lineRaw = execSync(
            `grep -n -i -m 3 "${query.replace(/"/g, '')}" "${file}" 2>/dev/null`,
            { encoding: 'utf8', timeout: 3000 }
          ).trim()

          const lines = lineRaw.split('\n').filter(Boolean)
          for (const line of lines) {
            const match = line.match(/^(\d+):(.*)/)
            if (match) {
              results.push({
                file,
                line: parseInt(match[1]),
                preview: match[2].trim().slice(0, 120),
                folder: folder.label,
              })
            }
          }
        } catch { continue }
      }
    } catch { continue }
  }

  return NextResponse.json({ results: results.slice(0, 40), query })
}
