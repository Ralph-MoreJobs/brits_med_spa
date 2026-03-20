---
name: download-image
description: Downloads images from URLs, resizes them, converts to WebP, and saves to public/images/. Use for downloading stock images from Pexels or other sources for local caching.
disable-model-invocation: false
allowed-tools: Bash(node *), Bash(npm *), Read, Edit, Write
argument-hint: "<url> <filename> [width] [height] [quality]  OR  batch [quality]"
---

# Download, Resize & Convert Images to WebP

This skill downloads images from URLs (e.g. Pexels), resizes them, converts to WebP format, and saves them to `public/images/` for local caching.

## Prerequisites

Ensure `sharp` is installed:

```bash
npm ls sharp || npm install --save-dev sharp
```

Ensure the output directory exists:

```bash
mkdir -p public/images
```

## Single Image Mode

Download and convert a single image:

```bash
node ${CLAUDE_SKILL_DIR}/download-image.mjs --url "$0" --filename "$1" --width $2 --height $3 --quality $4
```

**Arguments:**
- `$0` — Image URL (required)
- `$1` — Output filename without extension (required, e.g. `hero-home`)
- `$2` — Resize width in pixels (optional)
- `$3` — Resize height in pixels (optional)
- `$4` — WebP quality 1-100 (optional, default: 80)

**Example:**
```
/download-image https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?w=800 hero-home 800
```

Creates `public/images/hero-home.webp` resized to 800px wide.

## Batch Mode

Download ALL images defined in `app/data/images.ts`:

```bash
node ${CLAUDE_SKILL_DIR}/download-image.mjs --batch --quality $1
```

**Arguments:**
- `$0` — Must be `batch`
- `$1` — WebP quality 1-100 (optional, default: 80)

**Example:**
```
/download-image batch 75
```

### After Batch Completes

The script outputs a JSON manifest mapping key paths to local file paths. Use it to:

1. **Update `app/data/images.ts`** — Replace all Pexels URLs with local paths (e.g. `"/images/hero-home.webp"`).
2. **Update `next.config.ts`** — If ALL images are now local, remove the `remotePatterns` entry for `images.pexels.com`.
3. **Verify** — Run `npm run build` to confirm everything resolves correctly.
