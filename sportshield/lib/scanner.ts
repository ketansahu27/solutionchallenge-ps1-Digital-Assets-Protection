import { calculateSeverity } from './utils';

const PLATFORMS = ['YouTube', 'Instagram', 'X', 'TikTok', 'Other'] as const;
const HANDLES = ['@sportsfan99', '@highlights_daily', '@matchreplays', '@soccer_edits', '@football_hub', '@nba_clips'];
const IMAGE_PLACEHOLDERS = [
  'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop'
];

export function runSimulatedScan(assetId: string) {
  const numViolations = Math.floor(Math.random() * 6); // 0 to 5 violations
  const violations = [];

  for (let i = 0; i < numViolations; i++) {
    const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];
    const views = Math.floor(Math.random() * 4999000) + 1000; // 1k to 5M views
    
    // Generate a realistic looking fake URL
    const urlHash = Math.random().toString(36).substring(2, 11);
    let violation_url = '';
    switch(platform) {
      case 'YouTube': violation_url = `https://youtube.com/watch?v=${urlHash}`; break;
      case 'Instagram': violation_url = `https://instagram.com/p/${urlHash}`; break;
      case 'X': violation_url = `https://x.com/user/status/${urlHash}`; break;
      case 'TikTok': violation_url = `https://tiktok.com/@user/video/${urlHash}`; break;
      default: violation_url = `https://example.com/video/${urlHash}`; break;
    }

    violations.push({
      asset_id: assetId,
      platform,
      violation_url,
      estimated_views: views,
      severity: calculateSeverity(views),
      status: 'new',
      screenshot_url: IMAGE_PLACEHOLDERS[Math.floor(Math.random() * IMAGE_PLACEHOLDERS.length)],
      uploader_handle: HANDLES[Math.floor(Math.random() * HANDLES.length)],
      monetized: Math.random() > 0.5,
    });
  }

  return violations;
}
