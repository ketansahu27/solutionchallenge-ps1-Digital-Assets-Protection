import { ViolationWithAsset } from '@/types';
import { formatDate } from './utils';

export function generateEvidenceText(violation: ViolationWithAsset): string {
  return `DMCA TAKEDOWN NOTICE - EVIDENCE BUNDLE
================================================================
Generated At: ${formatDate(new Date().toISOString())}
Reference ID: ${violation.id}

1. COPYRIGHT OWNER INFORMATION
----------------------------------------------------------------
Organization: SportShield Protected Entity
Role: Rights Owner / Authorized Agent

2. ORIGINAL ASSET INFORMATION
----------------------------------------------------------------
Asset ID: ${violation.assets.id}
Asset Title: ${violation.assets.title}
Asset Type: ${violation.assets.asset_type}
Perceptual Fingerprint: ${violation.assets.fingerprint}

3. INFRINGING MATERIAL INFORMATION
----------------------------------------------------------------
Platform: ${violation.platform}
Infringing URL: ${violation.violation_url}
Uploader Handle: ${violation.uploader_handle || 'Unknown'}
Estimated Views: ${violation.estimated_views.toLocaleString()}
Monetized: ${violation.monetized ? 'Yes' : 'No'}
Detected At: ${formatDate(violation.detected_at)}

4. STATEMENT OF GOOD FAITH
----------------------------------------------------------------
I have a good faith belief that the use of the material in the manner 
complained of is not authorized by the copyright owner, its agent, or the law.

5. STATEMENT OF ACCURACY
----------------------------------------------------------------
The information in this notification is accurate, and under penalty of 
perjury, that I am authorized to act on behalf of the owner of an 
exclusive right that is allegedly infringed.

[AUTOMATED SYSTEM GENERATED EVIDENCE]
`;
}
