# AI Writing Detector

Pattern-level AI writing detection and rewriting. Not just another AI classifier.

## How It Works

1. **Pattern Scan** — Identifies 43 structural patterns that AI writing produces
2. **Rewrite** — Replaces AI patterns with 109 natural alternatives
3. **Re-scan** — Catches any survivors with a second pass

## Patterns Detected

- **AI Fillers**: delve, tapestry, robust, comprehensive, leverage, etc.
- **Formulaic Transitions**: "in conclusion", "furthermore", "moreover"
- **Hedging Language**: "it is important to note", "it should be noted"
- **Hollow Intensifiers**: "very", "really", "quite", "extremely"
- **Buzzwords**: "synergy", "paradigm", "ecosystem", "stakeholder"
- **Generic Openers**: "in today's world", "in recent years"
- **Perfect Grammar**: Suspiciously perfect (no contractions)
- **Uniform Paragraphs**: Paragraphs too similar in length
- **Repetitive Structure**: Sentences start with similar patterns
- **Passive Voice**: Excessive passive constructions
- **Unnecessary Adverbs**: Overuse of -ly adverbs
- **Listicle Format**: Excessive numbered lists

## Tech Stack

- **Frontend**: Next.js + React + Tailwind CSS
- **API**: Next.js API routes
- **AI Engine**: Claude API (Anthropic) for advanced rewriting
- **Blockchain**: Solana SPL token burn mechanic
- **Extension**: Chrome Extension (Manifest V3)

## Quick Start

### 1. Run the Demo (No Build Required)

```bash
# Open the standalone demo in your browser
open public/demo.html
```

### 2. Run the Node.js Test

```bash
# Test the core engine
node test.js
```

### 3. Run the Next.js App

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:3000
```

## Core Engine

The detection engine is pure JavaScript/TypeScript with no dependencies:

```javascript
const { patternScan, calculateScore } = require('./lib/patterns');
const { applyReplacements } = require('./lib/replacements');

const text = "Your AI-generated text here...";

// Pass 1: Pattern scan
const findings = patternScan(text);
const score = calculateScore(findings);

// Pass 2: Apply replacements
const { text: rewritten, changes } = applyReplacements(text);

// Pass 3: Re-scan
const survivors = patternScan(rewritten);
```

## API Usage

### POST /api/audit

```json
{
  "text": "Your text here..."
}
```

Response:

```json
{
  "original": "Your text here...",
  "rewritten": "Cleaned text...",
  "findings": [...],
  "score": 45,
  "wordCount": 150,
  "changes": [...],
  "diff": [...],
  "timestamp": "2026-01-01T00:00:00Z"
}
```

## Tokenomics (Optional)

- **Target**: ~$0.25 per audit
- **Mechanic**: Dynamic token burn on Solana
- **Price**: Adjusts based on live token price from Jupiter/DexScreener

## Chrome Extension

1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `chrome-extension/` folder

## Deployment

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Environment Variables

```
ANTHROPIC_API_KEY=sk-ant-...
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
TOKEN_MINT=YOUR_SPL_TOKEN_MINT
```

## Pricing

| Tier | Price | Features |
|------|-------|----------|
| Free | $0 | 3 audits/day |
| Pro | $9.99/mo | Unlimited audits |
| Token | Burn ~$0.25 | Per audit |

## License

MIT — Open source the detection engine, keep the tokenomics private.

## Credits

Inspired by [avoidaiwriting.com](https://www.avoidaiwriting.com) — a pattern-level AI writing detector with token burn mechanics.
