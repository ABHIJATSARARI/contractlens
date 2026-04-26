<div align="center">

<img src="docs/assets/hero_banner.png" alt="ContractLens — AI Contract Risk Analyzer" width="100%" />

<br/>
<br/>

[![Next.js](https://img.shields.io/badge/Next.js_15-App_Router-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-Concurrent-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5.9-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-Utility_First-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

<br/>

### *Legal documents belong to lawyers. Clarity belongs to you.*

**ContractLens** instantly surfaces hidden risks inside any legal contract — giving SME founders an expert-level risk report and plain-English clause rewrites in seconds, with zero legal background required.

<br/>

[🚀 **Get Started**](#-getting-started) &nbsp;·&nbsp; [🛡️ **Features**](#%EF%B8%8F-key-features) &nbsp;·&nbsp; [🗂️ **Project Structure**](#%EF%B8%8F-project-structure) &nbsp;·&nbsp; [🤝 **Contributing**](#-contributing)

</div>

---

## The Problem ContractLens Solves

You're a founder. A potential partner sends over a 14-page vendor agreement. Your options are:

- Pay a lawyer **$400/hour** to review it
- Sign and hope for the best
- Try to parse dense legalese yourself at midnight

**ContractLens is option 4.** Drop the contract in, get a full risk breakdown in seconds — which clauses are dangerous, why they matter, and exactly how to rewrite them.

It doesn't replace your lawyer. It means you walk into that conversation already knowing what to ask about.

---

## 🎬 How It Works

<div align="center">
<img src="docs/assets/workflow.png" alt="ContractLens 4-step workflow" width="85%" />
</div>

<br/>

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────────┐     ┌────────────────────┐
│  1. Upload      │────▶│  2. AI Parses    │────▶│  3. Risk Report     │────▶│  4. Rewrite Ready  │
│                 │     │                  │     │                     │     │                    │
│  PDF, Word,     │     │  Document is     │     │  Every risky clause │     │  Side-by-side diff │
│  Image, Text,   │     │  read, chunked   │     │  is scored High /   │     │  shows original vs │
│  Drive, Dropbox │     │  and analyzed    │     │  Medium / Low risk  │     │  balanced rewrite  │
└─────────────────┘     └──────────────────┘     └─────────────────────┘     └────────────────────┘
```

---

## 🛡️ Key Features

### ⚡ Instant Risk Score — 0 to 100

Every contract gets a single risk score the moment analysis completes.

| Score Range | What It Means | Indicator |
|:-----------:|:--------------|:---------:|
| **0 – 29** | Low risk. Standard terms, nothing alarming. | 🟢 |
| **30 – 69** | Moderate risk. A few clauses warrant attention. | 🟡 |
| **70 – 100** | High risk. Do not sign without changes. | 🔴 |

---

### 🔍 Clause-Level Analysis Across 5 Legal Vectors

ContractLens doesn't just flag "something looks wrong." It tells you *exactly* what to look at and why.

| Legal Vector | What ContractLens Flags |
|:-------------|:------------------------|
| **Indemnification** | Overly broad scope, no liability cap, indemnifying the counterparty for *their own* negligence |
| **Limitation of Liability** | Asymmetric caps — your damages capped low while theirs are unlimited |
| **Intellectual Property** | Accidental background IP transfers, work-for-hire overreach, perpetual royalty-free licenses |
| **Termination** | Auto-renewal traps, no termination-for-convenience right, punishing post-termination obligations |
| **Payment & Penalties** | Payment windows over 60 days, compounding late fees, hidden penalty structures |

---

### 📁 Upload Anything — It Handles It

ContractLens accepts every format a contract might arrive in:

| Format | How It's Processed |
|:-------|:-------------------|
| **PDF** | Sent as a multimodal binary directly to the AI vision pipeline |
| **Word (.doc / .docx)** | Extracted server-side via `mammoth` before analysis |
| **Images (JPG, PNG, WEBP)** | Treated as scanned documents via the vision pipeline |
| **Plain Text / Markdown** | Streamed directly as-is |
| **CSV** | Parsed as plain text, useful for tabular contract data |

---

### ☁️ Import Directly from Cloud Storage

No need to download and re-upload. Connect your cloud storage and pick the file directly.

<table>
  <tr>
    <td align="center" width="200">
      <img src="https://img.icons8.com/color/64/google-drive--v2.png" width="48"/><br/><br/>
      <b>Google Drive</b><br/>
      <sub>OAuth 2.0 · Drive Picker API<br/>Supports all file types in Drive</sub>
    </td>
    <td width="40"></td>
    <td align="center" width="200">
      <img src="https://img.icons8.com/color/64/dropbox.png" width="48"/><br/><br/>
      <b>Dropbox</b><br/>
      <sub>Dropbox Chooser SDK<br/>Secure server-side proxy download</sub>
    </td>
  </tr>
</table>

---

### ✍️ Side-by-Side Diff Viewer

For every flagged clause you get a **word-level diff** — not just a rewrite, but a precise visual of what changed and why:

```
┌─────────────────────────────┐    ┌──────────────────────────────────────┐
│  ORIGINAL (Risky)           │    │  SUGGESTED REWRITE (Balanced)        │
│                             │    │                                      │
│  "The Client shall          │    │  "Each party shall indemnify the     │
│   indemnify Provider        │    │   other party for losses arising     │
│   against ALL claims..."    │    │   solely from its own negligence..." │
│                             │    │                                      │
│   ~~against ALL claims~~    │    │   + for losses arising solely from   │
└─────────────────────────────┘    └──────────────────────────────────────┘
```

Red = what was removed. Green = what the safer version adds. Grey = unchanged context.

---

### 🎓 Built-in Guided Tour

First time opening ContractLens? A step-by-step onboarding tour (powered by react-joyride) walks you through every feature automatically. You can replay it any time from the navbar.

---

### 🎨 Animated, Polished Interface

ContractLens feels premium to use:

- **Splash screen** — branded animated intro on every launch
- **Drag-and-drop** upload zone with live visual feedback
- **Analyzing screen** — animated orbiting rings + live status updates as the AI works
  - *"Parsing document structure..."*
  - *"Identifying high-risk clauses..."*
  - *"Evaluating severity & legal implications..."*
  - *"Drafting balanced rewrites..."*
- **Results** — clause cards animate in sequentially, expand on click
- All transitions powered by `motion/react`

---

## 🏗️ Tech Stack

```
┌─────────────────────────────────────────────────────────────────────┐
│  CONTRACTLENS — TECHNICAL OVERVIEW                                  │
├────────────────────┬────────────────────────────────────────────────┤
│  Framework         │  Next.js 15  (App Router, Server Actions)      │
│  Language          │  TypeScript 5.9  (strict mode)                 │
│  UI Library        │  React 19  (concurrent rendering)              │
│  Styling           │  Tailwind CSS 4.x + tw-animate-css             │
│  Animations        │  motion/react  (Framer Motion v12)             │
│  AI Engine         │  Google Gemini via @google/genai SDK           │
│  Word Parsing      │  mammoth  (server action)                      │
│  Diff Engine       │  diff  (word-level comparison)                 │
│  Cloud: Drive      │  Google Drive Picker API + GIS OAuth 2.0       │
│  Cloud: Dropbox    │  Dropbox Chooser JS SDK                        │
│  Onboarding        │  react-joyride                                 │
│  Icons             │  lucide-react                                  │
└────────────────────┴────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

Before you run ContractLens locally, you'll need:

- **Node.js** v18 or later
- An **AI API key** for the contract analysis engine
- *(Optional)* A Google Cloud project with the Drive Picker API enabled
- *(Optional)* A Dropbox app key for Dropbox import

### 1 · Clone

```bash
git clone https://github.com/your-username/contractlens.git
cd contractlens
```

### 2 · Install

```bash
npm install
```

### 3 · Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and configure:

```env
# ── Required ─────────────────────────────────────────
# Powers all contract analysis in ContractLens
NEXT_PUBLIC_GEMINI_API_KEY="your_api_key_here"

# ── Optional: Google Drive Import ────────────────────
# Create a project at console.cloud.google.com
# Enable: Google Drive API + Google Picker API
NEXT_PUBLIC_GOOGLE_CLIENT_ID="your_google_client_id"
NEXT_PUBLIC_GOOGLE_API_KEY="your_google_picker_api_key"

# ── Optional: Dropbox Import ─────────────────────────
# Create an app at www.dropbox.com/developers
NEXT_PUBLIC_DROPBOX_APP_KEY="your_dropbox_app_key"
```

> **Note:** Only the `NEXT_PUBLIC_GEMINI_API_KEY` is required. ContractLens runs fully without the cloud storage integrations — those are progressive enhancements.

### 4 · Run

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** — you'll see the ContractLens splash screen.

---

## 🗂️ Project Structure

```
contractlens/
│
├── app/                          # Next.js App Router
│   ├── api/
│   │   └── fetch-url/
│   │       └── route.ts          # Server proxy: Dropbox secure file download
│   │
│   ├── actions.ts                # Server Action: Word document text extraction (mammoth)
│   ├── globals.css               # Base styles
│   ├── layout.tsx                # Root HTML layout + metadata
│   └── page.tsx                  # ContractLens — entire application UI
│
├── hooks/
│   └── use-mobile.ts             # Responsive breakpoint hook
│
├── lib/
│   └── utils.ts                  # cn() utility (clsx + tailwind-merge)
│
├── docs/
│   └── assets/
│       ├── hero_banner.png       # README header image
│       └── workflow.png          # README workflow diagram
│
├── .env.example                  # Environment variable reference
├── next.config.ts                # Next.js config
├── tsconfig.json                 # TypeScript config
└── package.json
```

---

## 🔌 Internal API

ContractLens has one internal API route used for the Dropbox integration.

### `POST /api/fetch-url`

A server-side proxy that downloads a file from a Dropbox direct link. This avoids CORS issues and prevents the raw Dropbox URL from being exposed on the client.

**Request:**
```json
{ "url": "https://dl.dropboxusercontent.com/scl/fi/..." }
```

**Response:**
```json
{
  "base64": "<base64-encoded file content>",
  "contentType": "application/pdf"
}
```

---

## 🧠 Analysis Engine — How the AI Works

The contract is sent to the AI with a tightly constrained system prompt — instructing it to act as an **expert contract lawyer and General Counsel for SMEs**. The model returns a strict JSON schema:

```typescript
interface AnalysisResult {
  riskScore: number;          // 0 = completely safe · 100 = do not sign
  summary: string;            // Plain-English paragraph summarizing overall risk
  clauses: {
    originalText: string;     // Verbatim quote from the contract
    severity: 'High' | 'Medium' | 'Low';
    explanation: string;      // Why this is risky, in plain English
    suggestedRewrite: string; // A legally balanced replacement clause
  }[];
}
```

**Why `temperature: 0.2`?** Legal analysis needs consistency. Low temperature keeps the model grounded in the contract text and reduces hallucination. The schema-enforced JSON output ensures results are always parseable and structured.

---

## 🔐 Privacy

- **Zero persistence.** ContractLens holds your contract in memory only for the duration of the analysis. Nothing is written to disk or any database.
- **Direct HTTPS.** File content goes from your browser → our server → AI API → back to your browser. No third-party logging.
- **Minimal OAuth scope.** The Google Drive integration requests `drive.readonly` only — ContractLens cannot modify or delete your Drive files.
- **Dropbox proxy.** The Dropbox file download goes through our server route to avoid leaking the direct Dropbox URL on the client.

> ⚠️ ContractLens is a decision-support tool, not legal advice. Always review AI output with a qualified legal professional before signing any agreement.

---

## 🛠️ Scripts

| Command | What It Does |
|:--------|:-------------|
| `npm run dev` | Dev server at `localhost:3000` with hot reload |
| `npm run build` | Production build (checks for type errors) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run clean` | Wipe the `.next` build cache |

---

## 🤝 Contributing

ContractLens is open source. Contributions, bug reports, and feature ideas are very welcome.

```bash
# 1. Fork → Clone
git clone https://github.com/your-username/contractlens.git

# 2. Create a branch
git checkout -b feat/your-feature-name

# 3. Make your changes, then commit
git commit -m "feat: describe what you changed"

# 4. Push and open a PR
git push origin feat/your-feature-name
```

Please use [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `docs:`, `refactor:`, etc.

---

## 📄 License

MIT © ContractLens Contributors. See [LICENSE](LICENSE) for full terms.

---

<div align="center">

Built for the founders who sign contracts they shouldn't have to read alone.

<br/>

**⭐ Star this repo if ContractLens helped protect your business.**

</div>
