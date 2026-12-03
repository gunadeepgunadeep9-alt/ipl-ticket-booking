# IPL Ticket Booking — Project Structure & Analysis

## 1. Overview & Tech Stack

**`ipl-ticket-booking`** is a single-page React web application built with Vite for browsing upcoming IPL matches, booking tickets, and viewing booking history backed by Supabase.

### Dependencies (`package.json`)
- **UI Framework:** `react` (`^19.2.8`), `react-dom` (`^19.2.8`)
- **Routing:** `react-router-dom` (`^7.18.4`)
- **Backend / Database Client:** `@supabase/supabase-js` (`^2.117.0`)
- **Build Tool:** `vite` (`^8.3.0`) with `@vitejs/plugin-react` (`^6.1.1`)
- **Linting:** `eslint` (`^10.10.0`), `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`

### NPM Scripts
- `npm run dev` — Starts the Vite development server (`vite`)
- `npm run build` — Builds the production bundle (`vite build`)
- `npm run lint` — Runs ESLint across the project (`eslint .`)
- `npm run preview` — Previews the production build locally (`vite preview`)

---

## 2. Directory Tree

```text
ipl-ticket-booking/
├── index.html                          # HTML entry point mounting #root
├── package.json                        # Project metadata, scripts, and dependencies
├── package-lock.json                   # Locked npm dependency tree
├── vite.config.js                      # Vite configuration with React plugin
├── eslint.config.js                    # Flat ESLint config for JS/JSX & React Hooks/Refresh
├── README.md                           # Default React + Vite template README
├── structure.md                        # This project structure & analysis document
├── public/
│   ├── favicon.svg                     # Site favicon referenced by index.html
│   └── icons.svg                       # Template SVG sprite/icons file
└── src/
    ├── main.jsx                        # React root mount (StrictMode + App)
    ├── App.jsx                         # BrowserRouter, Navbar, and route definitions
    ├── App.css                         # Main application & responsive styles
    ├── index.css                       # Base Vite template CSS variables & #root layout
    ├── Supabase.js                     # Supabase client initialization
    ├── assets/
    │   ├── hero.png                    # Default Vite template asset
    │   ├── react.svg                   # Default Vite template asset
    │   └── vite.svg                    # Default Vite template asset
    ├── components/
    │   └── Navbar.jsx                  # Top navigation bar with route links
    └── pages/
        ├── Home.jsx                    # Landing page ("/")
        ├── Matches.jsx                 # Upcoming matches grid ("/matches")
        ├── Booking.jsx                 # Ticket booking form & live summary ("/booking")
        ├── BookingHistory.jsx          # Bookings table fetched from Supabase ("/history")
        └── ticketbooking.code-workspace # VS Code workspace file pointing to ../../..
```

---

## 3. Application Architecture & Routing

```text
index.html (<div id="root">)
  └── src/main.jsx (StrictMode)
        └── src/App.jsx (<BrowserRouter>)
              ├── <Navbar />                  (persistent header)
              └── <Routes>
                    ├── "/"        -> <Home />
                    ├── "/matches" -> <Matches />
                    ├── "/booking" -> <Booking />
                    └── "/history" -> <BookingHistory />
```

1. **Entry Point (`src/main.jsx`):** Imports `./index.css` and renders `<App />` inside `<StrictMode>` into `#root`.
2. **Router Shell (`src/App.jsx`):** Wraps the app in `<BrowserRouter>`, renders `<Navbar />` above `<Routes>`, and imports `./App.css`.
3. **Navigation (`src/components/Navbar.jsx`):** Displays the `"IPL Ticket Booking"` heading and four `<Link>` items:
   - `Home` -> `/`
   - `Matches` -> `/matches`
   - `Book Ticket` -> `/booking`
   - `Booking History` -> `/history`

---

## 4. File-by-File Breakdown

### Root Configuration
- **`index.html`:** Sets `<title>ipl-ticket-booking</title>`, links `/favicon.svg`, and loads `/src/main.jsx` as an ES module.
- **`vite.config.js`:** Minimal config enabling `@vitejs/plugin-react`.
- **`eslint.config.js`:** Uses ESLint flat config (`defineConfig`), ignores `dist/`, and applies `@eslint/js` recommended rules, `reactHooks.configs.flat.recommended`, and `reactRefresh.configs.vite` to `**/*.{js,jsx}`.

### Pages (`src/pages/`)
- **`Home.jsx`:** Stateless component rendering `<h1>Welcome to IPL Ticket Booking</h1>`.
- **`Matches.jsx`:**
  - Defines a local `MatchCard(props)` component rendering `team1 vs team2`, venue (`📍`), date (`📅`), and a `Book Ticket` `<button>`.
  - `Matches()` renders two hardcoded `<MatchCard>` instances inside `.matches-grid`:
    1. `RCB` vs `CSK` at `M. Chinnaswamy Stadium, Bengaluru` on `25 March 2026`
    2. `lsg` / `kkr` (see Issues below) at `Narandramodhi stadium gujarath` on `26 March 2026`
- **`Booking.jsx`:**
  - Controlled form state via `useState`: `name`, `tickets`, `stand`, `venue`.
  - Form inputs:
    - Name (`text`)
    - Number of Tickets (`number`, `min="1"`)
    - Select Stand (`General Stand`, `VIP Stand`)
    - Select Venue (`Wankhede Stadium`, `M. Chinnaswamy Stadium`)
  - Live preview card (`.booking-details`) mirroring current state values (defaulting to `"-"` when empty).
  - `handleBooking()` validates that all four fields are non-empty, inserts `{ name, tickets: Number(tickets), stand, venue }` into the Supabase `bookings` table, and shows browser `alert()` feedback on validation error, failure, or success.
- **`BookingHistory.jsx`:**
  - Holds `bookings` state (`useState([])`).
  - Clicking `"View Bookings"` triggers `getBookings()`, which queries `supabase.from("bookings").select("*")` and stores the returned rows in `bookings`.
  - Renders rows inside `.history-table` (`Name`, `Tickets`, `Stand`, `Venue`), keyed by `booking.id`.

### Data Layer (`src/Supabase.js`)
- Creates and exports the `supabase` client via `createClient(supabaseUrl, supabaseKey)` from `@supabase/supabase-js`.
- Interacts with a single Supabase table observed in code: **`bookings`** with fields `id`, `name`, `tickets`, `stand`, and `venue`.

### Styling (`src/index.css` & `src/App.css`)
- **`src/index.css`:** Retains default Vite template styles (`:root` CSS custom properties, `@media (prefers-color-scheme: dark)`, centered `#root` container with `width: 1126px` and `border-inline`, `h1`/`h2`/`p`/`code` rules).
- **`src/App.css`:** Defines the application's actual visual styling:
  - Light cream page background (`#fcfae5`) and dark navy header/accents (`#182b49`, hover `#294773`, focus/highlight `#96d4fb`).
  - `.navbar` & `.navbar-links` flex layout.
  - `.matches-grid` responsive CSS grid (`repeat(auto-fit, minmax(280px, 1fr))`) and `.match-card` cards.
  - `.booking-page`, `.booking-form`, and `.booking-details` card layout.
  - `.history-page`, `.history-button`, `.history-table-wrapper`, and `.history-table`.
  - **`@media (max-width: 700px)`:** Stacks navbar vertically, collapses `.matches-grid` to 1 column, and transforms `.history-table` into stacked mobile cards using `td::before` pseudo-elements (`Name`, `Tickets`, `Stand`, `Venue`).

---

## 5. Observed Issues & Cleanup Notes

1. **Case-sensitive import mismatch (`Booking.jsx`, `BookingHistory.jsx`):**
   Both files import `from "../supabase"`, while the file on disk is `src/Supabase.js` (capital `S`). This resolves on case-insensitive Windows filesystems but will fail on Linux/CI/production build environments.
2. **Stray character in `src/App.jsx` (line 21):**
   `<Route path="/history" element={<BookingHistory />} />0` has a trailing `0` inside `<Routes>`.
3. **Duplicate prop & inactive button in `src/pages/Matches.jsx`:**
   - Lines 34–35 pass `team2="lsg"` followed by `team2="kkr"` instead of `team1="LSG"` and `team2="KKR"`, leaving `props.team1` undefined on the second card.
   - The `Book Ticket` button inside `MatchCard` has no `onClick` handler or `<Link>` to `/booking`.
4. **Venue mismatch between `Matches.jsx` and `Booking.jsx`:**
   `Matches.jsx` lists `M. Chinnaswamy Stadium, Bengaluru` and `Narandramodhi stadium gujarath`, whereas `Booking.jsx` only offers `Wankhede Stadium` and `M. Chinnaswamy Stadium`.
5. **Duplicate CSS block in `src/App.css`:**
   Lines 111–123 define `.booking-form input` and `.booking-form input:focus`, which are immediately repeated and combined with `.booking-form select` on lines 124–143.
6. **Leftover template/workspace files:**
   - `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, and `public/icons.svg` are unused template assets.
   - `src/index.css` still includes template dark-mode and `.counter` rules that conflict partially with `src/App.css` (e.g., `h1`/`h2` color in dark mode vs white card backgrounds).
   - `src/pages/ticketbooking.code-workspace` is placed inside `src/pages/` rather than the repository root.
7. **Hardcoded Supabase config in `src/Supabase.js`:**
   The Supabase URL and publishable key are hardcoded directly in `src/Supabase.js` instead of using Vite environment variables (`import.meta.env.VITE_*`).
