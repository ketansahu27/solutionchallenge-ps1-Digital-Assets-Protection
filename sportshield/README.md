# SportShield - Digital Asset Protection Platform

SportShield is a full-stack MVP application designed to help sports organizations (leagues, clubs, broadcasters) identify, track, and act on unauthorized use of their official digital media across the internet.

Built for rights managers and legal counsel, the platform simulates real-time crawling and perceptual hashing to detect pirated content, compute severity, and streamline the DMCA takedown process into a single click.

## Features List
- **Asset Library & Hashing**: Upload official match footage and images to generate a unique deterministic fingerprint.
- **Simulated Crawling Engine**: Trigger scans to simulate finding unauthorized uploads across YouTube, Instagram, X, TikTok, etc.
- **Real-time Dashboard**: Overview of protected assets, active violations, and blocked views.
- **Violation Triage**: Filter and sort violations by platform and severity (Critical, High, Medium, Low).
- **One-Click Takedowns**: Auto-generate DMCA evidence bundles and simulate sending takedown notices to platforms.
- **Takedown Queue**: Track the lifecycle of submitted notices from 'submitted' to 'acknowledged' and 'removed'.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui & Recharts
- **Database & Auth**: In-Memory Mock Database (No external dependencies!)

## Prerequisites
- Node.js 18+
- Vercel account (optional, for deployment)

## Local Setup Steps

1. **Clone repo**:
   ```bash
   git clone <repository-url>
   cd sportshield
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000`. You will be instantly logged into the Demo account!

## Testing Steps (The User Journey)
1. The app starts directly on the Dashboard, pre-populated with mock data.
2. Navigate to Assets and click **"Upload Asset"**.
3. Upload a sample image or video.
4. Once uploaded, click **"Run Scan"** on the asset card. This simulates the crawling engine and will generate 0-5 fake violations.
5. Navigate to the **Violations** tab to see the detected pirated content.
6. Click **"View Details"** on a violation to review the auto-generated DMCA Evidence Bundle.
7. Click **"Send Takedown"** to submit the notice.
8. Navigate to **Takedowns** to view the queue. Click **"Cycle Status"** to simulate the platform acknowledging and removing the content.

## Deployment Steps (Vercel)
1. Push your local repository to GitHub.
2. Log in to Vercel and import your project.
3. Click **Deploy**. Vercel will automatically build and host the Next.js app.
*Note: Because this project uses an in-memory database for extreme portability, data resets when the Vercel function sleeps. This is perfect for quick hackathon demos!*

## Known MVP Limitations
- **Database**: Uses an in-memory store instead of an external database for easy deployment.
- **Fingerprinting**: The perceptual hash generation is a deterministic simulation based on file metadata.
- **Scanning**: The crawler does not hit real APIs; it generates realistic fake violation data.
- **Takedowns**: The takedown API doesn't send actual emails to YouTube/Instagram; it tracks the workflow internally.
