# Little Lemon (Web)

**A restaurant's website, where you can read about the food and book a table.**

[![CI](https://github.com/A-bv/Capstone-react/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

**[Open the live site](https://a-bv.github.io/Capstone-react/).** First built as the final project of Meta's Front-End Developer course. Also built for [iOS](https://github.com/A-bv/Capstone-iOS) and [React Native](https://github.com/A-bv/Capstone-react-native). See also the [Figma prototype](wireframe-little-lemon-react.fig).

## Features

- **Booking:** pick a date, a time and the number of guests, then get a confirmation.
- **Home page:** read the daily specials, the reviews and the restaurant's story.
- **Contact:** find the address, the phone number and the email from any page.
- **Any screen:** the pages adapt from a phone to a desktop.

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

## Tests

- **Unit and component tests (Vitest, Testing Library):** the booking form, the times on offer and the contact dialog.
- **Accessibility tests (axe):** every page, and the contrast of the colors.
- **Browser tests (Playwright):** a booking, and the menu on a phone. They run on a computer, not in CI.
- **CI:** GitHub Actions runs the other tests and the code checks on every push to main.

## What's real and what isn't

- **Bookings:** simulated. Every booking is accepted and none is saved.
- **Times:** made up from the date, not from a real restaurant.
- **Specials and reviews:** examples.

## Accessibility

**Grade: 2/3.** Every WCAG 2.1 AA criterion reviewed on December 27, 2026, with no known problem left.

**To reach 3/3:** listen to the site with a screen reader.

## Build & run

Requires Node.js 22 or later and npm.

```bash
git clone https://github.com/A-bv/Capstone-react.git
cd Capstone-react
npm install
npm start
```

The site runs at `http://localhost:5173/Capstone-react/`.

Run `npm test` for the tests. For the browser tests, run `npx playwright install chromium` once, then `npm run test:e2e`.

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
