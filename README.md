# Little Lemon (Web)

**An accessible, responsive restaurant booking site built with React, TypeScript and Vite.**

[![CI](https://github.com/A-bv/Capstone-react/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

Browse the highlights and testimonials, then book a table with a validated reservation form. Part of the Meta Front-End Developer certification, and one of three Little Lemon capstones, alongside the [iOS](https://github.com/A-bv/Capstone-iOS) and [React Native](https://github.com/A-bv/Capstone-react-native) versions. **Live site: [a-bv.github.io/Capstone-react](https://a-bv.github.io/Capstone-react/).**

<p align="center">
  <img src="docs/screenshots/home-desktop.jpg" alt="Home page on desktop: the Little Lemon hero and daily specials" width="88%">
</p>
<p align="center">
  <img src="docs/screenshots/booking-desktop.jpg" alt="Booking page on desktop: the reservation form" width="43%">
  <img src="docs/screenshots/home-phone.jpg" alt="Home page on a phone" width="20%">
  <img src="docs/screenshots/booking-phone.jpg" alt="Booking page on a phone" width="20%">
</p>

## Features

- **Book a table**: a reservation form that validates each field and confirms your booking. It's a demo, so the booking is not saved.
- **Browse the restaurant**: daily specials and customer reviews on the home page (sample content, not live data).
- **Works on any screen**: the layout and navigation adapt from phone to desktop.
- **Get in touch**: a dialog with the restaurant's address, phone and email, and a jump to the About section from the top bar.

It follows the included Figma prototype (`wireframe-little-lemon-react.fig`).

## Architecture

The app follows a layered architecture. The code has five layers:

- **Navigation** picks which page is shown: the Router opens a page from its address.
- **Presentation** is what the visitor sees: Pages, the Components they are made of, their Styling and the Local state that Components keep.
- **Logic** holds the Reducer, which works out the new values after each action.
  - e.g. it replaces the times on offer when the date changes.
- **Data** is where the data comes from: the Mock API stands in for a server.
- **Built-in content** is what ships with the site: the Assets, i.e. its pictures.

The layers are roles, and not every one has its own folder: two of the three pages are functions in `src/App.tsx`, and the Reducer sits in `src/components/`. There is no server: the Mock API runs in the browser, and a booking it accepts is not saved anywhere.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router opens the Pages, which are made of Components. Components give the Router an address, take their style from Styling, keep values in Local state, show Assets, send actions to the Reducer and send data to the Mock API. The Reducer gets data from the Mock API. Pages also show Assets. There is no server.">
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

Why not another architecture:

- **Redux** shares state between many pages. Here no state is shared between pages: the booking form and the menu each keep their own.
- **Next.js** renders pages on a server. Here the site is static files on GitHub Pages, so there is no server to render on.
- **Feature folders** group the code by feature. Here booking is the only feature, so grouping by kind of file is easier to follow.

</details>

### Workflow

1. **Launch.** The app starts at the *Router*, which opens the page for the address.
   - e.g. `src/App.tsx` opens the home page at `/`.
2. **Display.** A *Page* is made of *Components*, which take their look from *Styling* and show *Assets*.
   - e.g. the home page shows `Header`, `Main`, `Testimonials` and `AboutUs`.
3. **Action.** While you fill the form, its *Component* keeps what you type in *Local state* and checks each field.
   - e.g. `BookingForm` checks the email when you leave the field.
4. **Update.** When a change needs new data, the component sends an action to the *Reducer*, which gets it from the *Mock API*.
   - e.g. picking a date calls `updateTimes` in `src/components/bookingReducer.ts`, which gets that day's times.
5. **Submit.** When you submit a valid form, the component sends its data to the Mock API.
   - e.g. `submitAPI` in `src/api.ts` takes the booking.
6. **Next page.** The component gives the Router an address, and the flow starts again at step 2.
   - e.g. `/confirmed`.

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

React Testing Library + Vitest drive the booking flow (field validation, the date-driven time list, and the guard that keeps the confirmation page behind a real booking) alongside the shared UI, and axe-core checks the three pages against the WCAG 2.1 A and AA rules. Color contrast, which jsdom cannot measure, was checked separately and meets AA. CI runs them with formatting, linting and type checks on every push.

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
