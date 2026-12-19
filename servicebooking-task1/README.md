# QuickServe - Service Booking Website (Task 01)

Swynex Technologies Curriculum V2 - Web Development Internship (Simulated Project)

## Original-to-Output Workflow
1. **Input:** Created synthetic service records in `practice-data.csv` with id, name, category, price, duration, rating, availability, and description.
2. **UI Structure:** Built semantic HTML5 layout in `index.html` with header, filter bar, service grid, how-it-works section, and booking modal.
3. **Styling & Responsiveness:** Styled with `style.css` using CSS Grid (`1fr` mobile, `2 cols` tablet at `640px`, `3 cols` desktop at `960px`) and visible focus outlines.
4. **Interactivity & Accessibility:** Added `script.js` to render service cards, filter by search/category with ARIA live status updates, and handle keyboard-accessible `<dialog>` booking confirmations.

## Assumptions & Decisions
- Since `practice-data.csv` was not attached to the brief, 6 clearly labeled synthetic Indian home-service records were used.
- The data is mirrored inside `script.js` so reviewers can double-click `index.html` locally without hitting browser `file://` CORS errors.
- No real personal details, credentials, or backend APIs are used; bookings only show a demo confirmation message.

## Setup & Reproduction
1. Keep `index.html`, `style.css`, `script.js`, `practice-data.csv`, and `README.md` in the same folder.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Press `F12` and toggle Device Toolbar to test mobile (`375px`), tablet (`768px`), and desktop (`1280px`) layouts.

## Limitations
- Bookings are simulated on the client side with no database storage.
- Editing `practice-data.csv` requires updating the `servicesData` array in `script.js` unless run on a local server.

## Validation Evidence

| Case ID | Test Scenario | Expected Result | Observed Result | Evidence |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | Responsive layout (`375px`, `768px`, `1280px`) | 1 col mobile, 2 col tablet, 3 col desktop; no horizontal scroll. | Cards reflowed cleanly across all three breakpoints. | DevTools screenshot (`tc01-responsive.png`). |
| TC-02 | Search & category filter (`Cleaning` + `bathroom`) | Only `Bathroom Deep Cleaning` appears; count shows `Showing 1 of 6 services`. | Filtered accurately and updated live status text without reload. | Filter screenshot (`tc02-filter.png`). |
| TC-03 | Keyboard booking modal (`Tab`, `Enter`, `Escape`) | Modal opens with focus inside, validates required fields, shows confirmation, closes on `Escape`. | Native `<dialog>` handled focus, validation, demo confirmation, and `Escape` close. | Modal screenshot (`tc03-modal.png`). |