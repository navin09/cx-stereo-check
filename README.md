# Stereo Check - Chrome Extension

A simple Chrome extension to test whether you're wearing your headphones or earphones correctly. Verify that the left channel is in your left ear and the right channel is in your right ear.

## Features

- Test left and right audio channels independently
- Generates a clean 440Hz (default) sine wave tone
- Visual feedback showing which channel is playing
- Simple, intuitive interface
- Interface supports both light and dark themes
- Settings view allows setting theme, volume, and frequency
  of the tone
- Built with React, TypeScript, and Vite

## Installation

### Chrome Web Store

Install Stereo Check from the [Chrome Web Store](https://chromewebstore.google.com/detail/stereo-check/kbkmcgebeedbpjoljincmjkikebihhag).

### Development Mode

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the extension:
   ```bash
   npm run build
   ```
4. Load the extension in Chrome:
   - Open `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `dist` folder

### Usage

1. Click the extension icon in your Chrome toolbar
2. Put on your headphones/earphones
3. Click the "LEFT" button - you should hear sound only in your left ear
4. Click the "RIGHT" button - you should hear sound only in your right ear
5. If the channels don't match, flip your headphones around!

## Development

```bash
# Install dependencies
npm install

# Development mode (for testing UI changes)
npm run dev

# Build for production
npm run build

# Lint code
npm run lint
```

## Technical Details

- Uses Web Audio API with `StereoPannerNode` for accurate stereo panning
- Generates a 440Hz sine wave (A4 musical note) by default
- Volume set to 30% for comfortable listening
- Properly manages audio resources and cleanup

## Tech Stack

- React 19
- TypeScript
- Vite 7
- Web Audio API
- Chrome Extension Manifest V3

## License

This project is licensed under the GNU General Public License v3.0 - see the [LICENSE](LICENSE) file for details.

This means:

- You can freely use and modify this software
- You must share the source code of any modifications
- Derivative works must also be licensed under GPLv3
- Commercial use requires providing source code under GPLv3

### Fonts

The bundled fonts in `public/fonts/` are cut-down versions of [Geist and Geist Mono](https://github.com/vercel/geist-font), licensed under the SIL Open Font License 1.1 — see [public/fonts/OFL.txt](public/fonts/OFL.txt). They are not covered by the GPLv3.
