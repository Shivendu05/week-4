# Week 4: Movies Explorer (React + API Integration)

A ReactJS application that fetches and displays movie data dynamically using the public **Studio Ghibli API**.

## Features
- Fetches a list of movies from a public API
- Search filter (title / director / producer)
- Loading + error states for better UX
- Click any movie to fetch **details by id** (dynamic fetching)
- Responsive grid layout

## API
- Base: `https://ghibliapi.vercel.app`
- Films: `GET /films`
- Film details: `GET /films/:id`

## Run Locally
```bash
npm install
npm run dev
```

## Report
See `REPORT.md` for a detailed explanation of how data is fetched, processed, and rendered (including error handling strategies and code samples).

## Documentation
See `documentation.md` for a developer-focused overview (project structure, data flow, and how the app works).
