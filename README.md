# 🎬 CineMatch — Movie Recommendation System

CineMatch is a **React-based movie discovery and recommendation web application** powered by **TMDB movie data**. It combines **content-based filtering using TF-IDF similarity** with **genre-based matching** to help users discover movies similar to their interests.

🔗 **Live Demo:** https://movie-recommendation-system-gamma-seven.vercel.app

---

## ✨ Features

### 🎞️ Movie Discovery

* Browse **Trending, Popular, and Top Rated** movies
* Responsive movie carousels and interactive movie cards
* Movie posters, release years, genres, and details

### 🔍 Live Search

* Type-ahead movie search
* Search results with **poster previews and release years**
* Powered by TMDB movie data

### 🎬 Movie Details

* Movie poster and backdrop
* Overview and release year
* Genre information
* Detailed movie information

### 🤖 Smart Recommendations

* **Similar Movies You'll Love** — Content-based recommendations using **TF-IDF similarity** on movie plot/overview text
* **More Like This** — Genre-based movie recommendations

### 🎨 Interactive UI

* Smooth page transitions and hover animations
* Built using **Framer Motion**
* Responsive and beginner-friendly interface

---

## 🧠 Recommendation Approach

CineMatch uses two recommendation strategies:

### 1. Content-Based Filtering

Movie plot/overview text is converted into numerical representations using **TF-IDF (Term Frequency–Inverse Document Frequency)**.

Movies with similar textual representations are identified using similarity scores to generate relevant movie recommendations.

### 2. Genre-Based Matching

Movies are also matched based on their **genre information**, providing an additional recommendation layer for users looking for movies within similar categories.

---

## 🛠️ Tech Stack

| Category       | Technologies            |
| -------------- | ----------------------- |
| Frontend       | React 18, Vite          |
| Styling        | Custom CSS              |
| Animations     | Framer Motion           |
| Icons          | Lucide React            |
| HTTP Client    | Axios                   |
| Movie Data     | TMDB                    |
| Recommendation | TF-IDF + Genre Matching |
| Backend        | REST API                |
| Deployment     | Vercel                  |

> **Note:** This repository contains the frontend application. The recommendation engine and movie-data services are provided through a separate backend API.

---

## 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │       TMDB          │
                    │    Movie Data       │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    Backend API      │
                    │                     │
                    │  TF-IDF Similarity  │
                    │  Genre Matching     │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │                     │
                    │  Movie Discovery    │
                    │  Search             │
                    │  Movie Details      │
                    │  Recommendations    │
                    └──────────┬──────────┘
                               │
                               ▼
                         🌐 Vercel
```

---

## 📁 Project Structure

```text
movie-recommendation-system/
│
├── index.html
│
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── vercel.json
```

---

## 🔌 API Endpoints

The frontend communicates with the backend API hosted at:

`https://movie-rec-466x.onrender.com`

| Endpoint                | Purpose                                       |
| ----------------------- | --------------------------------------------- |
| `GET /home`             | Fetch Trending, Popular, and Top Rated movies |
| `GET /tmdb/search`      | Search movies by title                        |
| `GET /movie/id/:tmdbId` | Fetch movie details                           |
| `GET /movie/search`     | Fetch TF-IDF and genre-based recommendations  |

---

## 🚀 Getting Started

### Prerequisites

* Node.js **18+**
* npm

### Installation

```bash
git clone https://github.com/kancharla-vyshnavi/movie-recommendation-system.git

cd movie-recommendation-system

npm install
```

### Run Locally

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📦 Deployment

The application is deployed using **Vercel**.

🔗 **Live Application:**
https://movie-recommendation-system-gamma-seven.vercel.app

---

## 🎯 Project Highlights

* 🎬 Full-featured movie discovery experience
* 🤖 TF-IDF-based content recommendation
* 🏷️ Genre-based recommendation system
* 🔎 Real-time movie search
* 🔗 REST API integration
* ⚡ React + Vite frontend
* 🎨 Framer Motion animations
* ☁️ Vercel deployment

---


