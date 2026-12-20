# 🎬 CINEMATCH

**Discover movies. Explore actors. Find your next favourite.**

CINEMATCH is a movie discovery web application built using HTML, CSS, JavaScript and React. It uses the TMDB API to fetch movie information, trending titles, cast details and actor profiles.

## ✨ Features

- **Movie Discovery:** Browse trending movies and explore movie information.
- **Movie Details:** View movie posters, release information, descriptions and cast.
- **Actor Search:** Search for actors and explore their profiles.
- **Actor Details:** View actor biographies, personal information and known film credits.
- **Interactive Navigation:** Navigate between movie pages and actor profiles.

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript
- React
- React Router
- Vite
- TMDB API

## 📁 Project Structure

```text
CINEMATCH/
│
├── index.html
├── index.js
├── movie.html
├── movie.js
├── people.html
├── people.css
├── movie.css
├── styles.css
│
└── actor-app/
    ├── public/
    ├── src/
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- A TMDB API key

### 1. Clone the repository

```bash
git clone https://github.com/ishz07/CINEMATCH.git
cd CINEMATCH
```

### 2. Run the main website

Open `index.html` using a local development server.

### 3. Run the React actor application

```bash
cd actor-app
npm install
npm run dev
```

The React application will be available at the local URL provided by Vite.

**Note:** The main website and React actor application use separate local servers. Keep both running when testing navigation between them.

## 🎥 Data Source

Movie and actor information is provided by the [TMDB API](https://developer.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.

## 📌 Future Improvements

- Improved movie recommendations
- Watchlist functionality
- Movie and actor comparisons
- Enhanced responsive design

---

**Built as a personal web development project.**
