// API: Pull latest from all git repos
import { NextResponse } from 'next/server'
import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'
import { PATHS } from '@/lib/paths'

export async function POST() {
  const gitDir = PATHS.git
  const results: { name: string; result: string; error?: string }[] = []

  let entries: string[] = []
  try {
    entries = fs.readdirSync(gitDir)
  } catch {
    return NextResponse.json({ error: 'Cannot read git directory' }, { status: 500 })
  }

  for (const entry of entries) {
    const fullPath = path.join(gitDir, entry)
    const gitPath = path.join(fullPath, '.git')
    try {
      if (!fs.statSync(fullPath).isDirectory() || !fs.existsSync(gitPath)) continue
      const output = execSync('git pull --ff-only 2>&1', {
        cwd: fullPath,
        encoding: 'utf8',
        timeout: 15000,
      }).trim()
      results.push({ name: entry, result: output })
    } catch (e: unknown) {
      results.push({ name: entry, result: '', error: String(e).slice(0, 100) })
    }
  }

  return NextResponse.json({ results, pulledAt: new Date().toISOString() })
}
