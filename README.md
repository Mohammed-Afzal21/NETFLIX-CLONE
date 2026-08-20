# Netflix Clone

A responsive Netflix-inspired streaming platform UI built with **React.js** and **Tailwind CSS**.

This project was created to practice modern React development, reusable components, responsive UI design, state management, and frontend project structure.

## Features

* Netflix-inspired homepage
* Responsive design for desktop, tablet, and mobile
* Navigation bar
* Hero/banner section
* Trending movies section
* "More Reasons to Join" section
* Interactive FAQ accordion
* Subscription/email section
* Netflix-style footer
* Reusable React components
* Modern UI built with Tailwind CSS

## Tech Stack

* React.js
* JavaScript
* Tailwind CSS
* Vite
* React Hooks
* React Router
* HTML5
* CSS3

## Project Structure

```text
src/
├── assets/
│   ├── trend1.webp
│   ├── trend2.webp
│   ├── trend3.webp
│   ├── trend4.webp
│   └── bannerbg.jpg
│
├── components/
│   ├── Navbar.jsx
│   
│   ├── Trending.jsx
│   ├── Reasons.jsx
│   ├── Question.jsx
│   ├── Subscription.jsx
│   └── Footer.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd netflix-clone
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL shown in your terminal.

## React Concepts Used

This project helped me practice:

* Components
* Props
* `useState`
* Event handling
* Conditional rendering
* `.map()`
* Reusable components
* Component-based architecture
* Responsive design
* Tailwind CSS utility classes
* React Router

## FAQ Functionality

The FAQ section uses React's `useState` hook to control which question is currently open.

```jsx
const [open, setOpen] = useState(null)
```

Clicking a question updates the state and conditionally displays its answer.

## Future Improvements

* [ ] Add React Router movie detail pages
* [ ] Add movie search
* [ ] Add login and signup
* [ ] Add authentication
* [ ] Connect a movie API
* [ ] Add movie categories
* [ ] Add watchlist functionality
* [ ] Add video playback
* [ ] Add user profiles
* [ ] Add backend integration
* [ ] Deploy the application

## Screenshots

Add screenshots of your project here:

```text
screenshots/
├── homepage.png
├── trending.png
├── faq.png
└── footer.png
```

## Disclaimer

This project is a **Netflix-inspired educational project** created for learning and portfolio purposes.

Netflix is a trademark of Netflix, Inc. This project is not affiliated with or endorsed by Netflix.

## Author

**Mohammed Afzal**

Built with React.js and Tailwind CSS.
