// API: Recent file activity across all watched folders
import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { PATHS } from '@/lib/paths'

interface RecentFile {
  name: string
  path: string
  folder: string
  folderLabel: string
  modified: string
  modifiedMs: number
  ext: string
}

const WATCHED_FOLDERS = [
  { path: PATHS.clawdWorkspace, label: 'Clawd Workspace' },
  { path: PATHS.clawdSync, label: 'Clawd Sync' },
  { path: PATHS.obsidian, label: 'Obsidian' },
  { path: PATHS.onedriveProjects, label: 'OneDrive Projects' },
  { path: PATHS.onedriveHelix, label: 'OneDrive Helix' },
]

const SKIP_DIRS = new Set(['.git', 'node_modules', '.obsidian', '__pycache__', '.next'])
const ALLOWED_EXTS = new Set(['.md', '.txt', '.json', '.ts', '.js', '.py', '.pdf', '.docx', '.xlsx'])

function walkRecent(dir: string, label: string, results: RecentFile[], cutoffMs: number, depth = 0) {
  if (depth > 4) return
  let entries: fs.Dirent[]
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch { return }

  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    try {
      const stat = fs.statSync(fullPath)
      if (entry.isDirectory()) {
        walkRecent(fullPath, label, results, cutoffMs, depth + 1)
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase()
        if (!ALLOWED_EXTS.has(ext)) continue
        if (stat.mtimeMs < cutoffMs) continue
        results.push({
          name: entry.name,
          path: fullPath,
          folder: dir,
          folderLabel: label,
          modified: stat.mtime.toISOString(),
          modifiedMs: stat.mtimeMs,
          ext,
        })
      }
    } catch { continue }
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const days = parseInt(searchParams.get('days') || '7')
  const cutoffMs = Date.now() - days * 24 * 60 * 60 * 1000

  const results: RecentFile[] = []

  for (const folder of WATCHED_FOLDERS) {
    if (!fs.existsSync(folder.path)) continue
    walkRecent(folder.path, folder.label, results, cutoffMs)
  }

  results.sort((a, b) => b.modifiedMs - a.modifiedMs)

  return NextResponse.json({ files: results.slice(0, 50), total: results.length })
}
