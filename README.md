# Movie Search 🎬

A movie search app that fetches details from the OMDb API and displays the poster, title, year, rating, and plot — built with vanilla HTML, CSS, and JavaScript.

## How It Works

- Type a movie name and click **Search**
- The app fetches matching movie data from the OMDb API
- Displays the poster, title, release year, IMDb rating, and plot summary
- Shows an error message if the movie isn't found or the request fails

## Features

- Input validation — alerts if the search box is left empty
- Loading state shown while the request is in progress
- Graceful error handling for both "movie not found" and network failures
- Dark, Netflix-inspired UI with a card-style result layout

## Tech Stack

- HTML
- CSS
- JavaScript (Fetch API, no libraries or frameworks)

## API Used

[OMDb API](https://www.omdbapi.com/) — a free movie database API

## Getting Started

```bash
git clone https://github.com/siddhinaikare16/search-movie.git
cd search-movie
open index.html
```
