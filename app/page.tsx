'use client'

import { useState, useEffect, useCallback } from 'react'

// --- Types ---
interface RecentFile { name: string; path: string; folderLabel: string; modified: string; ext: string }
interface RepoStatus { name: string; branch: string; lastCommitMsg: string; lastCommitDate: string; dirty: boolean; unpushed: number; error?: string }
interface SearchResult { file: string; line: number; preview: string; folder: string }
interface MeetingEvent { subject?: string; title?: string; start: string; end: string; attendees?: string[]; calType?: 'work' | 'personal' }

// --- Helpers ---
function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}
function fileName(p: string) { return p.split('/').pop() || p }
function shortPath(p: string) { return p.replace('/Users/suhitanantula/', '~/') }

// --- UI primitives ---
function Panel({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{title}</span>
        {action}
      </div>
      {children}
    </div>
  )
}

function Badge({ label, color }: { label: string; color: string }) {
  return <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: color + '22', color, fontWeight: 600 }}>{label}</span>
}

function Btn({ onClick, children, loading }: { onClick: () => void; children: React.ReactNode; loading?: boolean }) {
  return (
    <button onClick={onClick} disabled={loading} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 5, background: 'var(--accent)', color: '#fff', border: 'none', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1 }}>
      {loading ? '...' : children}
    </button>
  )
}

// --- Main dashboard ---
export default function MissionControl() {
  const [files, setFiles] = useState<RecentFile[]>([])
  const [repos, setRepos] = useState<RepoStatus[]>([])
  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const [pulling, setPulling] = useState(false)
  const [pullResults, setPullResults] = useState<{ name: string; result: string }[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'repos' | 'files' | 'search'>('overview')
  const [meetingPrep, setMeetingPrep] = useState<{ title: string; brief: string; clientName?: string } | null>(null)
  const [prepLoading, setPrepLoading] = useState<string | null>(null)
  const [calendar, setCalendar] = useState<{ microsoft: MeetingEvent[]; google: MeetingEvent[] }>({ microsoft: [], google: [] })
  const [now, setNow] = useState(new Date())

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t) }, [])

  const loadFiles = useCallback(async () => {
    try { const r = await fetch('/api/files?days=7'); const d = await r.json(); setFiles(d.files || []) } catch { /* skip */ }
  }, [])

  const loadRepos = useCallback(async () => {
    try { const r = await fetch('/api/repos'); const d = await r.json(); setRepos(d.repos || []) } catch { /* skip */ }
  }, [])

  const loadCalendar = useCallback(async () => {
    try { const r = await fetch('/api/calendar'); const d = await r.json(); setCalendar(d) } catch { /* skip */ }
  }, [])

  useEffect(() => { loadFiles(); loadRepos(); loadCalendar() }, [loadFiles, loadRepos, loadCalendar])

  const doSearch = useCallback(async () => {
    if (!search.trim() || search.length < 2) return
    setSearching(true)
    const r = await fetch(`/api/search?q=${encodeURIComponent(search)}`)
    const d = await r.json()
    setSearchResults(d.results || [])
    setSearching(false)
    setActiveTab('search')
  }, [search])

  const doPullAll = async () => {
    setPulling(true); setPullResults([])
    const r = await fetch('/api/git-pull', { method: 'POST' })
    const d = await r.json()
    setPullResults(d.results || [])
    setPulling(false)
    loadRepos()
  }

  const doMeetingPrep = async (event: MeetingEvent) => {
    const title = event.subject || event.title || 'Meeting'
    setPrepLoading(title)
    const r = await fetch('/api/meeting-prep', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title, time: event.start, attendees: event.attendees }),
    })
    const d = await r.json()
    setMeetingPrep({ title, brief: d.brief, clientName: d.clientName })
    setPrepLoading(null)
  }

  const allEvents = [
    ...calendar.microsoft.map(e => ({ ...e, calType: 'work' as const })),
    ...calendar.google.map(e => ({ ...e, calType: 'personal' as const })),
  ].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())

  const dirtyRepos = repos.filter(r => r.dirty || r.unpushed > 0)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--border)', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)' }}>⬡ Helix Mission Control</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>
            {now.toLocaleDateString('en-AU', { timeZone: 'Australia/Adelaide', weekday: 'long', day: 'numeric', month: 'long' })}
            {' · '}
            {now.toLocaleTimeString('en-AU', { timeZone: 'Australia/Adelaide', hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && doSearch()}
            placeholder="Search everything..."
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 12px', color: 'var(--text)', fontSize: 13, width: 240 }}
          />
          <Btn onClick={doSearch} loading={searching}>Search</Btn>
          <Btn onClick={doPullAll} loading={pulling}>↓ Pull All</Btn>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid var(--border)', padding: '0 24px', display: 'flex' }}>
        {(['overview', 'repos', 'files', 'search'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13,
            color: activeTab === tab ? 'var(--accent)' : 'var(--text-muted)',
            borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
            fontWeight: activeTab === tab ? 600 : 400,
          }}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {tab === 'repos' && dirtyRepos.length > 0 && (
              <span style={{ marginLeft: 6, background: 'var(--amber)', color: '#000', borderRadius: 10, padding: '1px 5px', fontSize: 10, fontWeight: 700 }}>{dirtyRepos.length}</span>
            )}
          </button>
        ))}
      </div>

      <div style={{ padding: 24, maxWidth: 1400, margin: '0 auto' }}>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Panel title="Today & Tomorrow">
              {allEvents.length === 0 && (
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>No events — calendar auth may need setup</span>
              )}
              {allEvents.map((event, i) => {
                const title = event.subject || event.title || 'Untitled'
                const time = new Date(event.start).toLocaleTimeString('en-AU', { timeZone: 'Australia/Adelaide', hour: '2-digit', minute: '2-digit' })
                const isWork = event.calType === 'work'
                return (
                  <div key={i} style={{ padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 6, borderLeft: `3px solid ${isWork ? 'var(--blue)' : 'var(--green)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{title}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 3 }}>
                          {time} · <Badge label={isWork ? 'Work' : 'Personal'} color={isWork ? 'var(--blue)' : 'var(--green)'} />
                        </div>
                      </div>
                      <Btn onClick={() => doMeetingPrep(event)} loading={prepLoading === title}>Prep</Btn>
                    </div>
                  </div>
                )
              })}
            </Panel>

            <Panel title="Recent Files" action={<span style={{ color: 'var(--text-muted)', fontSize: 11 }}>last 7 days</span>}>
              {files.slice(0, 8).map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < 7 ? '1px solid var(--border)' : 'none' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{f.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.folderLabel}</div>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{relativeTime(f.modified)}</span>
                </div>
              ))}
            </Panel>

            <Panel title="Repos with Changes" action={<Btn onClick={doPullAll} loading={pulling}>↓ Pull All</Btn>}>
              {dirtyRepos.length === 0 && <span style={{ color: 'var(--green)', fontSize: 13 }}>All repos clean ✓</span>}
              {dirtyRepos.slice(0, 6).map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < dirtyRepos.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 11, marginLeft: 8 }}>{r.branch}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {r.dirty && <Badge label="dirty" color="var(--amber)" />}
                    {r.unpushed > 0 && <Badge label={`↑${r.unpushed}`} color="var(--purple)" />}
                  </div>
                </div>
              ))}
            </Panel>

            {pullResults.length > 0 && (
              <Panel title="Pull Results">
                {pullResults.map((r, i) => (
                  <div key={i} style={{ fontSize: 12, padding: '4px 0', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12 }}>
                    <span style={{ fontWeight: 600, minWidth: 160 }}>{r.name}</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily: 'monospace' }}>{r.result.slice(0, 60)}</span>
                  </div>
                ))}
              </Panel>
            )}
          </div>
        )}

        {/* REPOS */}
        {activeTab === 'repos' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
              <Btn onClick={doPullAll} loading={pulling}>↓ Pull All Repos</Btn>
            </div>
            {repos.map((r, i) => (
              <div key={i} style={{ background: 'var(--surface)', border: `1px solid ${r.dirty ? '#f59e0b44' : 'var(--border)'}`, borderRadius: 8, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 12, marginLeft: 10 }}>{r.branch}</span>
                  {r.lastCommitMsg && <div style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 3 }}>{r.lastCommitMsg} · {r.lastCommitDate}</div>}
                  {r.error && <div style={{ color: 'var(--red)', fontSize: 11, marginTop: 3 }}>{r.error}</div>}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {r.dirty && <Badge label="uncommitted" color="var(--amber)" />}
                  {r.unpushed > 0 && <Badge label={`${r.unpushed} unpushed`} color="var(--purple)" />}
                  {!r.dirty && r.unpushed === 0 && !r.error && <Badge label="clean" color="var(--green)" />}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FILES */}
        {activeTab === 'files' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {files.map((f, i) => (
              <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{f.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 2, fontFamily: 'monospace' }}>{shortPath(f.path)}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Badge label={f.folderLabel} color="var(--accent)" />
                  <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{relativeTime(f.modified)}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SEARCH */}
        {activeTab === 'search' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {searchResults.length === 0 && !searching && (
              <span style={{ color: 'var(--text-muted)' }}>Use the search bar above — searches all watched folders</span>
            )}
            {searchResults.map((r, i) => (
              <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{fileName(r.file)}</span>
                  <Badge label={r.folder} color="var(--accent)" />
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: 11, fontFamily: 'monospace', marginTop: 3 }}>{shortPath(r.file)}:{r.line}</div>
                <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text)', background: 'var(--surface-2)', padding: '4px 8px', borderRadius: 4 }}>{r.preview}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Meeting prep modal */}
      {meetingPrep && (
        <div style={{ position: 'fixed', inset: 0, background: '#00000088', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }} onClick={() => setMeetingPrep(null)}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 28, maxWidth: 640, width: '90%', maxHeight: '80vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{meetingPrep.title}</div>
                {meetingPrep.clientName && <div style={{ color: 'var(--accent)', fontSize: 12, marginTop: 2 }}>{meetingPrep.clientName}</div>}
              </div>
              <button onClick={() => setMeetingPrep(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 20, lineHeight: 1 }}>×</button>
            </div>
            <div style={{ whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.7 }}>{meetingPrep.brief}</div>
          </div>
        </div>
      )}
    </div>
  )
}
