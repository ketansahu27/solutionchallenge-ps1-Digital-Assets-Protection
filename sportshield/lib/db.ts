import { Asset, Violation, Takedown, Profile } from '@/types'
import { generateFingerprint } from './fingerprint'

// Mock User
export const MOCK_USER: Profile = {
  id: 'demo-user-123',
  org_name: 'SportShield Demo',
  role: 'rights_manager',
  created_at: new Date().toISOString()
}

// Global In-Memory Store (Persists during Vercel function lifetime or local dev session)
const globalStore = global as typeof globalThis & {
  __assets?: Asset[];
  __violations?: Violation[];
  __takedowns?: Takedown[];
}

if (!globalStore.__assets) {
  // Pre-seed mock data
  globalStore.__assets = [
    {
      id: 'mock-asset-1',
      user_id: MOCK_USER.id,
      title: 'Champions League Final Highlights',
      asset_type: 'video',
      storage_path: 'mock/path.mp4',
      thumbnail_url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
      fingerprint: generateFingerprint('final_highlights.mp4', 104857600),
      status: 'active',
      created_at: new Date().toISOString(),
      scan_count: 1,
      last_scanned_at: new Date().toISOString()
    }
  ]
}

if (!globalStore.__violations) {
  globalStore.__violations = [
    {
      id: 'mock-violation-1',
      asset_id: 'mock-asset-1',
      user_id: MOCK_USER.id,
      platform: 'YouTube',
      violation_url: 'https://youtube.com/watch?v=fakelink123',
      detected_at: new Date(Date.now() - 86400000).toISOString(),
      estimated_views: 1250000,
      severity: 'critical',
      status: 'new',
      screenshot_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop',
      uploader_handle: '@soccer_edits',
      monetized: true,
      evidence_generated_at: null,
      notes: null
    },
    {
      id: 'mock-violation-2',
      asset_id: 'mock-asset-1',
      user_id: MOCK_USER.id,
      platform: 'TikTok',
      violation_url: 'https://tiktok.com/@user/video/fakelink456',
      detected_at: new Date(Date.now() - 43200000).toISOString(),
      estimated_views: 45000,
      severity: 'medium',
      status: 'new',
      screenshot_url: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=800&auto=format&fit=crop',
      uploader_handle: '@highlights_daily',
      monetized: false,
      evidence_generated_at: null,
      notes: null
    }
  ]
}

if (!globalStore.__takedowns) {
  globalStore.__takedowns = []
}

// DB Methods

export const db = {
  // Assets
  getAssets: () => globalStore.__assets || [],
  getAssetById: (id: string) => (globalStore.__assets || []).find(a => a.id === id) || null,
  addAsset: (asset: Asset) => {
    globalStore.__assets?.push(asset)
    return asset
  },
  updateAsset: (id: string, updates: Partial<Asset>) => {
    const assets = globalStore.__assets || []
    const index = assets.findIndex(a => a.id === id)
    if (index > -1) {
      assets[index] = { ...assets[index], ...updates }
      return assets[index]
    }
    return null
  },

  // Violations
  getViolations: () => globalStore.__violations || [],
  getViolationById: (id: string) => (globalStore.__violations || []).find(v => v.id === id) || null,
  getViolationsByAssetId: (assetId: string) => (globalStore.__violations || []).filter(v => v.asset_id === assetId),
  addViolations: (violations: Violation[]) => {
    globalStore.__violations?.push(...violations)
    return violations
  },
  updateViolation: (id: string, updates: Partial<Violation>) => {
    const violations = globalStore.__violations || []
    const index = violations.findIndex(v => v.id === id)
    if (index > -1) {
      violations[index] = { ...violations[index], ...updates }
      return violations[index]
    }
    return null
  },

  // Takedowns
  getTakedowns: () => globalStore.__takedowns || [],
  getTakedownByViolationId: (violationId: string) => (globalStore.__takedowns || []).find(t => t.violation_id === violationId) || null,
  addTakedown: (takedown: Takedown) => {
    globalStore.__takedowns?.push(takedown)
    return takedown
  },
  updateTakedown: (id: string, updates: Partial<Takedown>) => {
    const takedowns = globalStore.__takedowns || []
    const index = takedowns.findIndex(t => t.id === id)
    if (index > -1) {
      takedowns[index] = { ...takedowns[index], ...updates }
      return takedowns[index]
    }
    return null
  }
}
