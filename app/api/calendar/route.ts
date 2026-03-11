// API: Calendar events from Microsoft (work) + Google (personal + family)
// Calls the existing Python CLI scripts
import { NextResponse } from 'next/server'
import { execSync } from 'child_process'
import path from 'path'
import { PATHS } from '@/lib/paths'

function runPython(scriptPath: string, args: string): string {
  try {
    return execSync(`python3 ${scriptPath} ${args}`, {
      encoding: 'utf8',
      timeout: 15000,
    }).trim()
  } catch (e: unknown) {
    console.error('Python script error:', e)
    return ''
  }
}

export async function GET() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Adelaide' })
  const tomorrow = new Date(Date.now() + 86400000).toLocaleDateString('en-CA', { timeZone: 'Australia/Adelaide' })

  // Try Microsoft Graph calendar
  let msEvents: unknown[] = []
  try {
    const msScript = path.join(PATHS.msgraphCli, 'graph_cli.py')
    const msRaw = runPython(msScript, `calendar --start ${today} --end ${tomorrow} --json`)
    if (msRaw) msEvents = JSON.parse(msRaw)
  } catch (e) {
    console.error('MS Graph calendar error:', e)
  }

  // Try Google Calendar
  let googleEvents: unknown[] = []
  try {
    const gScript = path.join(PATHS.gworkspaceCli, 'gcli.py')
    const gRaw = runPython(gScript, `calendar --start ${today} --end ${tomorrow} --json`)
    if (gRaw) googleEvents = JSON.parse(gRaw)
  } catch (e) {
    console.error('Google calendar error:', e)
  }

  return NextResponse.json({
    microsoft: msEvents,
    google: googleEvents,
    date: today,
  })
}
