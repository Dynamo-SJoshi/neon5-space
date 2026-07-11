# Neon-5 Space Travel Booking System

Live hosted => https://dynamo-sjoshi.github.io/neon5-space/HTML%20project/test1.html
This project is a small space-travel booking site with:

- static HTML pages for the frontend
- an Express + MongoDB backend for booking submissions
- file upload support for passport images

## Project Structure

- `server.js` - backend entry point
- `models/Booking.js` - MongoDB booking schema
- `HTML project/` - frontend pages and assets
- `uploads/` - uploaded passport images

## Requirements

- Node.js 18+
- MongoDB running locally

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local `.env` file from `.env.example` if you want to override defaults.

3. Start MongoDB locally.

4. Run the server:

```bash
npm start
```

## Notes

- The booking form posts to `http://localhost:3000/api/book`.
- Passport uploads are stored in `uploads/`.
- The HTML pages are designed to work as a simple local site, so opening `HTML project/test1.html` in a browser should still work as before.
