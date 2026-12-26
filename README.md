# Little Lemon (Web)

**Browse the highlights and testimonials, then book a table with a validated reservation form.**

[![CI](https://github.com/A-bv/Capstone-react/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

Part of the Meta Front-End Developer certification, and one of three Little Lemon capstones, alongside the [iOS](https://github.com/A-bv/Capstone-iOS) and [React Native](https://github.com/A-bv/Capstone-react-native) versions. **Live site: [a-bv.github.io/Capstone-react](https://a-bv.github.io/Capstone-react/).**

<p align="center">
  <img src="docs/screenshots/home-desktop.jpg" alt="Home page on desktop: the Little Lemon hero and daily specials" width="88%">
</p>
<p align="center">
  <img src="docs/screenshots/booking-desktop.jpg" alt="Booking page on desktop: the reservation form" width="43%">
  <img src="docs/screenshots/home-phone.jpg" alt="Home page on a phone" width="20%">
  <img src="docs/screenshots/booking-phone.jpg" alt="Booking page on a phone" width="20%">
</p>

## Features

- **Book a table**: a reservation form that checks your details and confirms your booking. It's a demo, so the booking is not saved.
- **Browse the restaurant**: daily specials and customer reviews on the home page (sample content, not live data).
- **Works on any screen**: the layout and navigation adapt from phone to desktop.
- **Get in touch**: a dialog with the restaurant's address, phone and email, and a jump to the About section from the top bar.

It follows the included Figma prototype (`wireframe-little-lemon-react.fig`).

## Architecture

The app follows a layered architecture (Presentation, Logic, Data):

- **Presentation:** UI elements that show the data and handle the user's actions.
- **Logic:** the rules that work out the result of an action.
  - e.g. `updateTimes` returns the times on offer for the date the visitor picks.
- **Data:** provides the data and receives what the user submits.

On the diagram, Navigation and Built-in content are two more layers.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router opens the Pages, which are made of Components. Components give the Router an address, take their look from Styling, keep values in Local state, show Assets, send actions to the Reducer and send data to the Mock API. The Reducer gets data from the Mock API. Pages also show Assets. There is no server.">
    </picture>
  </a>
  <br>
  <sub>Full size: <a href="docs/architecture-light.png">light</a> · <a href="docs/architecture-dark.png">dark</a></sub>
</p>

<details>
<summary><b>Built with</b></summary>

| Role | Kind | Name |
| --- | --- | --- |
| Router | `LIBRARY` | [react-router-dom](https://www.npmjs.com/package/react-router-dom) |
| Local state | `LIBRARY` | [react](https://www.npmjs.com/package/react) |
| React | `LIBRARY` | [react-dom](https://www.npmjs.com/package/react-dom) |

</details>

<details>
<summary><b>Architecture alternatives</b></summary>

- **Redux** sends every change through one shared store. Here components keep their own state, so that store is not needed.
- **Next.js** renders pages on a server. Here the site is static files, so there is no server to render on.
- **Feature folders** group the code by feature. Here the site has three pages, so the code is grouped by layer.

</details>

### Workflow

- **Pick a date:** the form sends the new date to the Reducer, which gets that day's times from the Mock API.
- **Book:** the booking component sends a valid form to the Mock API, then gives the Router the address of the confirmation page.
  - e.g. `/confirmed`.

### Navigation

- **Unknown address:** the Router opens the home page.

### Presentation

- **Components:** the top bar and the footer are the same on every page.
  - e.g. the home page is `Header`, `Main`, `Testimonials` and `AboutUs`, between `Nav` and `Footer`.
- **Styling:** plain CSS files, with no styling library.
- **Local state:** `useState` holds a component's values while it is shown.
  - e.g. what the visitor types in the form and the errors it shows, and whether the top bar's menu is open.
- **Field checks:** the form checks a field when the visitor leaves it, and again on submit.
  - e.g. `BookingForm` refuses a date in the past. The occasion is not checked: it always has a value.

### Logic

- **Reducer:** when the date is today, it leaves out the times that have passed.
- **Local dates:** the Reducer reads the picked date in the visitor's time zone, so the times are those of the day picked.
  - e.g. `parseLocalDate`.

### Data

- **Mock API:** works out the times on offer from the day of the month, and accepts every booking.
  - e.g. `fetchAPI` and `submitAPI`.

## Build & run

Requires Node.js 22 or later and npm.

```bash
git clone https://github.com/A-bv/Capstone-react.git
cd Capstone-react
npm install
npm start
```

The site runs at `http://localhost:5173/Capstone-react/`.

## Tests

```bash
npm test
```

- **Booking flow**: field validation, the date-driven time list, and the guard that keeps the confirmation page behind a real booking.
- **Accessibility**: every page is checked against the WCAG 2.1 A and AA rules, and the color pairs are checked to meet the AA contrast ratio.
- **Shared UI**: the nav, the contact dialog, and the screen shown when a page fails.

These run in CI on each push, with formatting, linting and type checks. A real-browser booking and a phone-width navigation check run separately with `npm run test:e2e`.

## Deploy

The site is published to GitHub Pages with:

```bash
npm run deploy
```

## Engineering notes

Scripts, project structure, accessibility, testing, and the roadmap:
[docs/ENGINEERING.md](docs/ENGINEERING.md).

## Author

Built and maintained by [A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4).

## License

MIT. See [LICENSE](LICENSE).
