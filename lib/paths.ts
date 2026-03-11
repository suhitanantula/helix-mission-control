// Central path configuration — all watched folders
export const PATHS = {
  git: '/Users/suhitanantula/Documents/Git',
  clawdWorkspace: '/Users/suhitanantula/Documents/Git/clawd-workspace',
  clawdSync: '/Users/suhitanantula/Documents/clawd-sync',
  obsidian: '/Users/suhitanantula/Documents/Obsidian',
  onedriveProjects: '/Users/suhitanantula/Library/CloudStorage/OneDrive-HumanomicsStudios/1 Projects',
  onedriveHelix: '/Users/suhitanantula/Library/CloudStorage/OneDrive-HumanomicsStudios/Downloads Helix 2026',
  gworkspaceCli: '/Users/suhitanantula/Documents/Git/gworkspace-local-cli',
  msgraphCli: '/Users/suhitanantula/Documents/Git/msgraph-local-cli',
}

export const ADELAIDE_TZ = 'Australia/Adelaide'

export function adelaideDate() {
  return new Date().toLocaleDateString('en-CA', { timeZone: ADELAIDE_TZ })
}

export function adelaideTime() {
  return new Date().toLocaleTimeString('en-AU', {
    timeZone: ADELAIDE_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

// Client folder name → display name
export const CLIENT_NAMES: Record<string, string> = {
  'americans-for-responsible-innovation': 'ARI',
  'itziar': 'Itziar / ALC',
  'city-of-mitcham': 'City of Mitcham',
  'dfe-pls-backup-moved-to-onedrive': 'DfE PLS',
  'emma-aiken-klar': 'Emma Aiken-Klar',
  'studio-9': 'Studio 9',
  'timberlink': 'Timberlink',
  'wisetech': 'WiseTech',
  'ai-colab-commonwealth': 'AI Colab Commonwealth',
}
