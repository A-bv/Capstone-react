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

The app follows a layered architecture.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router opens the Pages and shows the Components around them, and both give it the next address. Pages are made of Components, take their look from Styling and show Assets. Components take their look from Styling, keep values in Local state, show Assets, send actions to the Reducer and send data to the Mock API. The Reducer gets data from the Mock API.">
    </picture>
  </a>
  <br>
  <sub>Full size: <a href="docs/architecture-light.png">light</a> · <a href="docs/architecture-dark.png">dark</a></sub>
</p>

The three main layers are **Presentation** (what the visitor sees), **Logic** (the rules behind the pages) and **Data** (where the data comes from).

<details>
<summary><b>Built with</b></summary>

| Part | Name | Used for | From |
| --- | --- | --- | --- |
| Router | [react-router-dom](https://www.npmjs.com/package/react-router-dom) | opening a page from its address | Remix |
| React | [react-dom](https://www.npmjs.com/package/react-dom) | drawing the site in the browser | Meta |

</details>

<details>
<summary><b>Architecture alternatives</b></summary>

- **Redux:** one store for the whole app, but the pages have almost nothing to share.
- **Next.js:** prepares the pages on a server, but this site has none.
- **Clean Architecture:** an extra layer between the pages and the data, which would mostly pass calls along.
- **Feature folders:** the code grouped by feature, which helps once an app has many of them.

</details>

<details>
<summary><b>Example workflow: booking a table</b></summary>

1. The visitor clicks "Booking". The **Router** opens the **Page**.
2. The visitor picks a date. A **Component** sends it to the **Reducer**.
3. The **Reducer** gets the times of that day from the **Mock API** and leaves out those already past.
4. The visitor fills in the form. The **Component** keeps the values in **Local state**.
5. The visitor sends the form. The **Component** checks it, then gives it to the **Mock API**.
6. The **Component** gives the **Router** the address of the confirmation page, which opens.

</details>

## Technical choices

### Mock API

A stand-in for a server, inside the browser.

- **How:** it works out the times from the date and accepts every booking, but saves nothing.
- **Why:** anyone can try the whole booking without a server.

### Navigation

A page's address comes after a `#`, e.g. `#/booking`.

- **How:** the host always sends the same file, and React Router reads what comes after the `#`.
- **Why:** a link can open a page directly on a simple host, e.g. GitHub Pages.

### Local state

- **`useState`:** a component redraws when one of its values changes, e.g. the name typed in the form.
- **`useReducer`:** the values change only through the **Reducer**, e.g. the times on offer.

### Separate rules

A reducer is a rule: a function that takes the current values and an action, and returns the new values.

- **How:** the form sends the action, e.g. a new date, and the reducer returns the times on offer.
- **Why:** tests can check a rule without opening a page.

### TypeScript

The code says what kind of value it expects.

- **How:** the compiler checks the code, e.g. the reducer can't be sent an unknown action.
- **Why:** a mistake shows up while coding, not on the site.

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
