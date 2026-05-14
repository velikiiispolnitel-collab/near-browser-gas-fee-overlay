# NEAR Gas Fee Overlay — Browser Extension

Chrome/Firefox extension that shows real-time NEAR gas fee estimates as an overlay on DEX and DeFi pages.

## Features
- Real-time gas price overlay on NEAR DEX/DeFi pages
- Color-coded gas indicators (green/yellow/red)
- Estimated costs for transfers and contract calls
- Auto-refresh every 30 seconds
- Draggable, dismissible overlay

## Supported Sites
- `*.near.org`
- `*.ref.finance`
- `*.aurora.dev`
- `*.traderjoexyz.com`

## Installation

### Chrome
1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select this directory

### Firefox
1. Open `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `manifest.json`

## Usage
1. Navigate to a supported NEAR DeFi site
2. The gas overlay appears automatically in the top-right corner
3. Click × to dismiss

## Files
| File | Description |
|------|-------------|
| `manifest.json` | Extension manifest (MV3) |
| `src/popup.html` | Popup UI with gas display |
| `src/popup.js` | Popup logic |
| `src/content.js` | Content script — creates overlay |
| `src/overlay.css` | Overlay styles |
| `src/background.js` | Background service worker |

## Testing
1. Load extension in Chrome/Firefox
2. Navigate to `https://app.ref.finance`
3. Verify gas overlay appears in top-right
4. Verify auto-refresh updates the values
