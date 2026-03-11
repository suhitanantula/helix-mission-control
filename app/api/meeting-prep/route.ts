// API: Generate meeting prep brief for a calendar event
import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { PATHS, CLIENT_NAMES } from '@/lib/paths'

function findClientFolder(title: string): string | null {
  const lower = title.toLowerCase()
  for (const [folder, name] of Object.entries(CLIENT_NAMES)) {
    if (lower.includes(name.toLowerCase()) || lower.includes(folder.replace(/-/g, ' '))) {
      return folder
    }
  }
  return null
}

function readClientMemory(clientFolder: string): string {
  const clientPath = path.join(PATHS.clawdWorkspace, 'clients', clientFolder)
  if (!fs.existsSync(clientPath)) return ''

  const files = fs.readdirSync(clientPath).filter(f => f.endsWith('.md'))
  let content = ''

  // Read clientmemory file first
  const memoryFile = files.find(f => f.startsWith('clientmemory'))
  if (memoryFile) {
    try {
      content += fs.readFileSync(path.join(clientPath, memoryFile), 'utf8').slice(0, 3000)
    } catch { /* skip */ }
  }

  // Read most recent meeting note
  const meetingFiles = files
    .filter(f => f.match(/^\d{4}-\d{2}-\d{2}/))
    .sort()
    .reverse()
    .slice(0, 2)

  for (const f of meetingFiles) {
    try {
      content += '\n\n---\n' + fs.readFileSync(path.join(clientPath, f), 'utf8').slice(0, 2000)
    } catch { /* skip */ }
  }

  return content
}

export async function POST(request: Request) {
  const { title, time, attendees } = await request.json()

  if (!title) {
    return NextResponse.json({ error: 'No meeting title provided' }, { status: 400 })
  }

  const clientFolder = findClientFolder(title)
  const clientMemory = clientFolder ? readClientMemory(clientFolder) : ''
  const clientName = clientFolder ? (CLIENT_NAMES[clientFolder] || clientFolder) : null

  // Call Claude for the brief
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not configured' }, { status: 500 })
  }

  const context = clientMemory
    ? `CLIENT MEMORY:\n${clientMemory}`
    : 'No client history found in system.'

  const prompt = `You are preparing a meeting brief for: "${title}"
Time: ${time || 'Today'}
Attendees: ${attendees?.join(', ') || 'Not specified'}

${context}

Generate a concise meeting prep brief with:
**Context** (2-3 sentences: who, what relationship, where things stand)
**Open Threads** (bullet points: unresolved items from last interactions)
**Talking Points** (3-5 bullet points for this meeting)
**Watch For** (1-2 things to listen for or clarify)

Be specific and direct. No filler.`

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5',
      max_tokens: 800,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  const data = await response.json() as { content?: Array<{ text: string }> }
  const brief = data.content?.[0]?.text || 'Could not generate brief'

  return NextResponse.json({ brief, clientFolder, clientName, hasHistory: !!clientMemory })
}
