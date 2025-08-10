# XYZW Adaptation Calculator

A tiny, zero-backend web app that helps you split a target total fairly across three items when you fix one of them in advance.

Given non‑negative base costs X, Y, Z, W, the app:
- Applies a 15% profit margin to each to get Xp, Yp, Zp, Wp.
- Sums them to K = Xp + Yp + Zp + Wp.
- Lets you choose a custom X2 and then scales Y, Z, W equally by a factor t so that:
  - R = K − X2
  - t = R / (Y + Z + W)
  - a = b = c = t, and therefore Y2 = t·Y, Z2 = t·Z, W2 = t·W
- Displays all derived values and warnings for invalid inputs.

Live behavior is implemented in `js/app.js` and wired to the UI in `index.html`.


## Features
- Simple, responsive UI (Bootstrap 5) with clear input/output sections
- Instant calculations on page load and via Calculate button
- Input validation with friendly messages
- Shows intermediate values (Xp, Yp, Zp, Wp, K), scaling factor t, and adapted values (Y2, Z2, W2)
- Works as a static site (no server required)


## How it works (math)
- Profit-added amounts: Xp = 1.15·X, Yp = 1.15·Y, Zp = 1.15·Z, Wp = 1.15·W
- Total with profit: K = Xp + Yp + Zp + Wp
- If you choose X2, remaining total for the other three is R = K − X2
- To keep fairness, we scale Y, Z, W by the same factor t:
  - t = R / (Y + Z + W)
  - a = b = c = t
  - Y2 = t·Y, Z2 = t·Z, W2 = t·W
- Edge cases handled:
  - If any input is not a valid non‑negative number → message shown
  - If Y + Z + W = 0:
    - If K ≈ X2 → sets t = 0 (deterministic), all adapted values 0
    - Else → shows a message that adaptation is impossible
  - If t < 0 → warns that adapted values will be negative (likely X2 too large)


## Getting started
You can use this project in two ways: as a plain static site or with the development server.

### Option A: Open as a static site
- Open `index.html` directly in a modern browser.
- Ensure the `css/` and `js/` folders are alongside `index.html`.

### Option B: Run with Webpack Dev Server
Requirements:
- Node.js 16+ (recommended: current LTS)
- npm 8+

Steps:
1. Install dependencies (dev tooling only):
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm start
   ```
   This runs `webpack-dev-server` using `webpack.config.dev.js` and opens the app in your default browser.

3. Build a production bundle:
   ```bash
   npm run build
   ```
   Output will be generated according to `webpack.config.prod.js` (typically in `dist/`).


## Usage
1. Enter non‑negative numbers for X, Y, Z, W.
2. Enter your desired X2.
3. Click Calculate. The app will display:
   - Xp, Yp, Zp, Wp and total K (with 15% profit)
   - t (the common scaling factor where a = b = c = t)
   - Adapted values Y2, Z2, W2 so that X2 + Y2 + Z2 + W2 = K
4. If inputs are invalid or create impossible constraints, an explanatory message appears.

Tips:
- You can also hit the Reset button to clear outputs (inputs keep their values).
- Values are displayed with up to two decimals; trailing zeros are trimmed.


## Project structure
```
C:/xampp/htdocs/xyzw-adption
├─ index.html          # Main page and UI
├─ js/app.js           # Core calculation logic and DOM bindings
├─ css/style.css       # Minimal custom styles
├─ webpack.common.js   # Shared webpack config
├─ webpack.config.dev.js
├─ webpack.config.prod.js
├─ package.json        # Scripts and dev tooling
├─ LICENSE.txt         # Project license
└─ static assets (favicon, icons, manifest)
```


## Accessibility notes
- Inputs are labeled and grouped in sections with headings
- Status messages are placed in an element with role="status"
- Keyboard users can tab through fields and buttons


## Troubleshooting
- Numbers must be finite and non‑negative. The app will show a message if any field is invalid.
- If you see a warning that t is negative, your chosen X2 is likely too large compared to K.
- If Y + Z + W = 0, adaptation is only possible when X2 equals K.
- If the dev server doesn’t start, ensure Node.js is installed and run `npm install` first.


## Contributing
Issues and pull requests are welcome. For substantial changes, please open an issue to discuss what you would like to change.


## License
See `LICENSE.txt` for licensing information.
