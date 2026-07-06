# Online Shopping App

A simple full-stack online shopping application with a Node.js backend and a static frontend.

## Features

- Product listing
- Add to cart
- View cart items
- Remove item from cart
- Checkout simulation

## Setup

1. Open a terminal in the project folder.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000` in your browser.

## GitHub & Vercel Deployment

1. Initialize git if needed:
   - `git init`
   - `git add .`
   - `git commit -m "Initial app setup"`
2. Create a new GitHub repository and add it as a remote:
   - `git remote add origin https://github.com/<your-username>/<repo-name>.git`
   - `git branch -M main`
   - `git push -u origin main`
3. Sign in to Vercel and import the GitHub repository.
4. Use the default settings; Vercel will detect the Node.js app and deploy it.
5. If Vercel prompts for a build command, use `npm install` and `npm start`.

## Files

- `server.js`: Express backend and API routes
- `public/index.html`: Frontend layout
- `public/styles.css`: Frontend styling
- `public/app.js`: Frontend logic
