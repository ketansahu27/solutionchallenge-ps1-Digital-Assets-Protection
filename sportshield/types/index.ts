export interface Profile {
  id: string
  org_name: string
  role: string
  created_at: string
}

export interface Asset {
  id: string
  user_id: string
  title: string
  asset_type: 'video' | 'image' | 'highlight'
  storage_path: string | null
  thumbnail_url: string | null
  fingerprint: string | null
  status: 'active' | 'archived'
  created_at: string
  scan_count: number
  last_scanned_at: string | null
}

export interface Violation {
  id: string
  asset_id: string
  user_id: string
  platform: 'YouTube' | 'Instagram' | 'X' | 'TikTok' | 'Other'
  violation_url: string
  detected_at: string
  estimated_views: number
  severity: 'critical' | 'high' | 'medium' | 'low'
  status: 'new' | 'reviewing' | 'takedown_sent' | 'resolved' | 'licensed'
  screenshot_url: string | null
  uploader_handle: string | null
  monetized: boolean
  evidence_generated_at: string | null
  notes: string | null
}

export interface ViolationWithAsset extends Violation {
  assets: Asset
}

export interface Takedown {
  id: string
  violation_id: string
  user_id: string
  submitted_at: string
  platform: string
  status: 'submitted' | 'acknowledged' | 'removed' | 'rejected'
  reference_number: string | null
  updated_at: string
}

export interface DashboardStats {
  totalAssets: number
  activeViolations: number
  takedownsSentThisMonth: number
  estimatedViewsBlocked: number
  violationsByPlatform: PlatformBreakdown[]
}

export interface PlatformBreakdown {
  platform: string
  count: number
}

export interface EvidenceBundle {
  violation: ViolationWithAsset
  generated_at: string
}

export interface ScanResult {
  violationsFound: number
  violations: Violation[]
}
