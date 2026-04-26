<div align="center">

<img src="docs/assets/hero_banner.png" alt="ContractLens Hero Banner" width="100%" />

<br/>
<br/>

<a href="#"><img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 15"/></a>
<a href="#"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"/></a>
<a href="#"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/></a>
<a href="#"><img src="https://img.shields.io/badge/Gemini_AI-3.1_Pro-8B5CF6?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI"/></a>
<a href="#"><img src="https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/></a>
<a href="#"><img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" alt="MIT License"/></a>

<br/>
<br/>

> **Legal documents belong to lawyers. Clarity belongs to you.**  
> ContractLens is an AI-powered contract intelligence tool that helps SMEs and founders instantly surface hidden risks, understand legal jargon in plain English, and get actionable rewrites — without needing a law degree.

<br/>

[**🚀 Try it Live**](#) · [**📖 Docs**](#getting-started) · [**🐛 Report Bug**](#) · [**✨ Request Feature**](#)

</div>

---

## ✨ What is ContractLens?

Most SMEs sign contracts under pressure — NDAs, SaaS agreements, vendor contracts, employment offers — without the bandwidth to scrutinize every clause. A single overlooked indemnification clause or a one-sided IP assignment can cost a business dearly.

**ContractLens** solves this with a one-click, AI-powered analysis pipeline. Upload any contract in any format, and within seconds you'll receive:

- 📊 A **risk score** from 0–100
- 🔍 Every **risky clause** flagged by category and severity
- 🧠 Plain-English **explanations** written for non-lawyers
- ✍️ Legally-sound **suggested rewrites** that protect your business

---

## 🎬 How It Works

<div align="center">
<img src="docs/assets/workflow.png" alt="ContractLens Workflow" width="85%" />
</div>

<br/>

| Step | What Happens |
|:----:|:-------------|
| **1. Upload** | Drag & drop or browse for your contract. Import directly from Google Drive or Dropbox. |
| **2. Parse** | The AI reads and parses the document — whether it's a PDF, Word doc, image scan, plain text, or CSV. |
| **3. Analyze** | Gemini 3.1 Pro examines the contract against 5 critical legal vectors and produces a structured risk report. |
| **4. Review** | Each flagged clause shows a side-by-side diff: the original risky text vs. the suggested balanced rewrite. |

---

## 🛡️ Key Features

### 🤖 AI-Powered Risk Analysis
Powered by **Google Gemini 3.1 Pro**, ContractLens uses a purpose-built legal analysis prompt trained across 5 high-risk legal vectors:

| Risk Vector | What We Look For |
|:---|:---|
| **Indemnification** | Overly broad scope, absence of liability caps, indemnifying the counterparty for their own negligence |
| **Limitation of Liability** | Asymmetric damage caps, unrealistically low limits that leave your business exposed |
| **Intellectual Property** | Unintentional background IP assignment, overly broad work-for-hire clauses, perpetual royalty-free licenses |
| **Termination** | Auto-renewal traps, lack of termination-for-convenience, onerous post-termination obligations |
| **Payment & Penalties** | Unusually extended payment windows, punitive late fees, hidden penalties |

### 📁 Universal Format Support
ContractLens handles virtually any contract format:

```
PDF  ·  Word (.doc, .docx)  ·  Images (JPG, PNG, WEBP)  ·  Plain Text  ·  Markdown  ·  CSV
```

- **Images & PDFs** are sent as multimodal inputs directly to Gemini's vision model
- **Word documents** are processed via `mammoth` server-side for accurate text extraction  
- **Text/Markdown/CSV** files are streamed and passed as plain text

### ☁️ Cloud Storage Integrations
Import contracts directly from your cloud storage — no downloads required:

<table>
  <tr>
    <td align="center">
      <img src="https://img.icons8.com/color/48/000000/google-drive--v2.png" width="40"/><br/>
      <b>Google Drive</b><br/>
      OAuth 2.0 · Google Picker API
    </td>
    <td align="center">
      <img src="https://img.icons8.com/color/48/000000/dropbox.png" width="40"/><br/>
      <b>Dropbox</b><br/>
      Dropbox Chooser API
    </td>
  </tr>
</table>

### 📊 Visual Risk Dashboard
- **Risk Score Gauge** — A 0–100 score with color-coded severity (🟢 Safe / 🟡 Moderate / 🔴 High Risk)
- **Severity Badges** — Each clause is tagged `HIGH`, `MEDIUM`, or `LOW` risk
- **Side-by-Side Diff Viewer** — Word-level diff highlighting exactly what changed between the original and suggested rewrite
- **Expandable Clause Cards** — Click any clause to expand a full explanation and the diff view

### 🎓 Interactive Onboarding Tour
A built-in Joyride-powered guided tour walks new users through every feature on first launch — no documentation needed.

### ⚡ Animated UI with Motion
Every interaction is polished with `motion/react` animations:
- Splash screen with animated logo on launch
- Smooth page transitions between upload → analyzing → results views
- Staggered clause card animations as results load
- Animated analysis progress bar with live status messages

---

## 🏗️ Tech Stack

```
Frontend            Next.js 15 (App Router)  ·  React 19  ·  TypeScript 5.9
Styling             Tailwind CSS 4.x  ·  tw-animate-css
Animations          motion/react (Framer Motion)
AI                  Google Gemini 3.1 Pro (@google/genai)
Document Parsing    mammoth (Word)  ·  Gemini Vision (PDF + Images)
Diff Engine         diff (word-level comparison)
Cloud Integrations  Google Drive Picker API  ·  Dropbox Chooser API
Onboarding          react-joyride
Icons               lucide-react
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A **Google Gemini API key** — [Get one free](https://aistudio.google.com/app/apikey)
- *(Optional)* Google Cloud project with Drive Picker API enabled
- *(Optional)* Dropbox developer account for cloud import

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/contractlens.git
cd contractlens
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and fill in your keys:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
# Required — Gemini AI for contract analysis
NEXT_PUBLIC_GEMINI_API_KEY="your_gemini_api_key_here"

# Optional — Google Drive integration
NEXT_PUBLIC_GOOGLE_CLIENT_ID="your_google_client_id"
NEXT_PUBLIC_GOOGLE_API_KEY="your_google_api_key"

# Optional — Dropbox integration
NEXT_PUBLIC_DROPBOX_APP_KEY="your_dropbox_app_key"
```

> [!IMPORTANT]
> The Gemini API key is the only **required** key. All cloud storage integrations are optional — the app works fully without them.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗂️ Project Structure

```
contractlens/
├── app/
│   ├── api/
│   │   └── fetch-url/          # Proxy endpoint for Dropbox file download
│   ├── actions.ts              # Server action: Word document text extraction
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Main application (single-page)
├── hooks/
│   └── use-mobile.ts           # Responsive breakpoint hook
├── lib/
│   └── utils.ts                # Utility functions (cn, etc.)
├── docs/
│   └── assets/                 # README images and documentation assets
├── .env.example                # Environment variable template
├── next.config.ts              # Next.js configuration
└── package.json
```

---

## 🔌 API Reference

### `POST /api/fetch-url`

A server-side proxy used to securely download files from Dropbox (avoiding CORS restrictions).

**Request body:**
```json
{
  "url": "https://dl.dropboxusercontent.com/..."
}
```

**Response:**
```json
{
  "base64": "<base64-encoded-file-content>",
  "contentType": "application/pdf"
}
```

---

### Server Action: `extractWordText(formData)`

Extracts plain text from `.doc` / `.docx` files server-side using the `mammoth` library. Called from the client via `'use server'` actions.

**Input:** `FormData` containing a `file` field  
**Output:** Extracted plain text string

---

## 🧠 AI Analysis Engine

The analysis prompt instructs Gemini to behave as an **expert contract lawyer and General Counsel for SMEs**. The structured output schema enforces:

```typescript
interface AnalysisResult {
  riskScore: number;       // 0 (safe) → 100 (extremely risky)
  summary: string;         // Plain-English overall risk summary
  clauses: Clause[];       // Array of flagged clauses
}

interface Clause {
  originalText: string;    // Exact quote from the contract
  severity: 'High' | 'Medium' | 'Low';
  explanation: string;     // Non-lawyer-friendly explanation
  suggestedRewrite: string; // Balanced, legally sound replacement
}
```

The model runs at `temperature: 0.2` for consistent, reliable legal analysis with minimal hallucination.

---

## 🔐 Privacy & Security

- **No data is stored.** Contracts are processed in-memory and sent directly to the Gemini API over HTTPS. Nothing is persisted to any database.
- **API keys are scoped.** The Google Drive integration requests only `drive.readonly` scope.
- **Dropbox downloads** go through a server-side proxy to prevent exposing direct Dropbox URLs on the client.
- This tool is intended as a **decision-support aid**, not a replacement for qualified legal counsel.

> [!WARNING]
> ContractLens is an AI-powered tool. Always consult a qualified legal professional before making any binding decisions based on the analysis output.

---

## 🛠️ Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Start the development server at `localhost:3000` |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |
| `npm run clean` | Clean the Next.js build cache |

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/my-new-feature`
3. **Commit** your changes: `git commit -m 'feat: add some feature'`
4. **Push** to the branch: `git push origin feature/my-new-feature`
5. **Open** a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

Built with ❤️ for founders and SMEs who deserve legal clarity.

<br/>

<a href="#">⭐ Star this repo if ContractLens saved your business!</a>

</div>
