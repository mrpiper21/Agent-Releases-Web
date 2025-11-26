// GitHub API service for fetching releases
// Repository: mrpiper21/Agent-Releases

export interface GitHubAsset {
  name: string
  browser_download_url: string
  size: number
  content_type: string
}

export interface GitHubRelease {
  tag_name: string
  name: string
  published_at: string
  assets: GitHubAsset[]
  body: string
}

export interface ReleaseDownload {
  windows?: {
    url: string
    name: string
    size: number
  }
  mac?: {
    url: string
    name: string
    size: number
  }
  linux?: {
    url: string
    name: string
    size: number
  }
  version: string
  publishedAt: string
}

const GITHUB_API_BASE = 'https://api.github.com'
const REPO_OWNER = import.meta.env.VITE_REPO_OWNER;
const REPO_NAME = import.meta.env.VITE_REPO_NAME;

/**
 * Fetches the latest release from GitHub
 */
export async function fetchLatestRelease(): Promise<GitHubRelease | null> {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`
    )
    
    if (!response.ok) {
      throw new Error(`Failed to fetch release: ${response.statusText}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching GitHub release:', error)
    return null
  }
}

/**
 * Fetches all releases from GitHub
 */
export async function fetchAllReleases(): Promise<GitHubRelease[]> {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/repos/${REPO_OWNER}/${REPO_NAME}/releases`
    )
    
    if (!response.ok) {
      throw new Error(`Failed to fetch releases: ${response.statusText}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching GitHub releases:', error)
    return []
  }
}

/**
 * Parses a release and extracts download URLs for each platform
 */
export function parseReleaseDownloads(release: GitHubRelease): ReleaseDownload {
  const downloads: ReleaseDownload = {
    version: release.tag_name,
    publishedAt: release.published_at,
  }

  // Collect Windows files to prioritize setup
  const windowsAssets: { setup?: GitHubAsset; exe?: GitHubAsset } = {}

  release.assets.forEach((asset) => {
    const name = asset.name.toLowerCase()
    
    // Windows - prioritize setup files, fallback to regular .exe
    // Exclude .blockmap files and other non-executable files
    if (name.endsWith('.exe') && !name.includes('.blockmap')) {
      if (name.includes('setup')) {
        windowsAssets.setup = asset
      } else if (!windowsAssets.exe) {
        windowsAssets.exe = asset
      }
    }
    
    // macOS - look for .dmg files
    if (name.includes('.dmg')) {
      downloads.mac = {
        url: asset.browser_download_url,
        name: asset.name,
        size: asset.size,
      }
    }
    
    // Linux - look for .AppImage files
    if (name.includes('.appimage')) {
      downloads.linux = {
        url: asset.browser_download_url,
        name: asset.name,
        size: asset.size,
      }
    }
  })

  // Set Windows download (prefer setup, fallback to regular exe)
  const windowsAsset = windowsAssets.setup || windowsAssets.exe
  if (windowsAsset) {
    downloads.windows = {
      url: windowsAsset.browser_download_url,
      name: windowsAsset.name,
      size: windowsAsset.size,
    }
  }

  return downloads
}

/**
 * Formats file size in bytes to human-readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

