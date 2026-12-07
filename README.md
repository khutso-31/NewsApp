# DailyNews

A beginner-friendly React news app built with Vite and the NewsAPI.

## Run the app

1. Create a free API key at [newsapi.org](https://newsapi.org/register).
2. In the folder containing `package.json`, copy `.env.example` to a new file named `.env`.
3. Replace `add_your_newsapi_key_here` in `.env` with your API key.
4. Run `npm.cmd install` once, then `npm.cmd run dev`.

The `.env` file is ignored by Git. Restart the Vite server after changing it.
Vite variables that start with `VITE_` are included in browser code, so this
setup is only suitable for a local student project. Use a backend proxy to
protect a key in a deployed application.

## Features

- Browse General, Business, Technology, Sports, Entertainment, Health, and Science.
- Search news by keyword.
- Read article descriptions, images, dates, and links to the original stories.
- See loading, error, and no-results messages.

## Screenshots

### Desktop

![DailyNews desktop screenshot](./screenshots/dailynews-desktop.png)

### Mobile

![DailyNews mobile screenshot](./screenshots/dailynews-mobile.png)

## NewsAPI free-plan limits

The NewsAPI Developer plan is for development and testing. It currently allows
100 requests per day, delays articles by 24 hours, searches articles up to a
month old, and enables browser requests from localhost. A deployed app needs a
plan that supports its hosting origin. See the [current plan details](https://newsapi.org/pricing).
