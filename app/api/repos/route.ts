// API: Git repo status across all repos in /Documents/Git
import { NextResponse } from 'next/server'
import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'
import { PATHS } from '@/lib/paths'

interface RepoStatus {
  name: string
  path: string
  branch: string
  lastCommit: string
  lastCommitMsg: string
  lastCommitDate: string
  dirty: boolean
  unpushed: number
  error?: string
}

function gitCommand(cmd: string, cwd: string): string {
  try {
    return execSync(cmd, { cwd, encoding: 'utf8', timeout: 5000 }).trim()
  } catch {
    return ''
  }
}

function getRepoStatus(repoPath: string): RepoStatus {
  const name = path.basename(repoPath)
  try {
    const branch = gitCommand('git rev-parse --abbrev-ref HEAD', repoPath)
    const lastCommit = gitCommand('git log -1 --format=%h', repoPath)
    const lastCommitMsg = gitCommand('git log -1 --format=%s', repoPath)
    const lastCommitDate = gitCommand('git log -1 --format=%ar', repoPath)
    const status = gitCommand('git status --porcelain', repoPath)
    const dirty = status.length > 0
    const unpushedRaw = gitCommand('git rev-list @{u}..HEAD --count 2>/dev/null || echo 0', repoPath)
    const unpushed = parseInt(unpushedRaw) || 0

    return { name, path: repoPath, branch, lastCommit, lastCommitMsg, lastCommitDate, dirty, unpushed }
  } catch (e: unknown) {
    return { name, path: repoPath, branch: '', lastCommit: '', lastCommitMsg: '', lastCommitDate: '', dirty: false, unpushed: 0, error: String(e) }
  }
}

export async function GET() {
  const gitDir = PATHS.git
  let entries: string[] = []
  try {
    entries = fs.readdirSync(gitDir)
  } catch {
    return NextResponse.json({ repos: [], error: 'Cannot read git directory' })
  }

  const repos: RepoStatus[] = []
  for (const entry of entries) {
    const fullPath = path.join(gitDir, entry)
    const gitPath = path.join(fullPath, '.git')
    try {
      if (fs.statSync(fullPath).isDirectory() && fs.existsSync(gitPath)) {
        repos.push(getRepoStatus(fullPath))
      }
    } catch { continue }
  }

  // Sort: dirty first, then by last commit date
  repos.sort((a, b) => {
    if (a.dirty && !b.dirty) return -1
    if (!a.dirty && b.dirty) return 1
    if (a.unpushed > b.unpushed) return -1
    return 0
  })

  return NextResponse.json({ repos })
}
