# Olamide Adebowale — Portfolio Website

A minimalist editorial personal portfolio built with plain **HTML, CSS, and JavaScript** for zero-config deployment on **GitHub + Vercel**.

## Project Structure

- `index.html` — All page content (Hero, Works/Websites, Experience, Expertise, Education & Courses, Contact)
- `styles.css` — Minimalist editorial styling with light/dark mode support
- `script.js` — Theme toggle, mobile navigation, experience category filters, and copy-email interaction

## Customizing Your Content

Open `index.html` anytime to add more websites under **Selected Works (`#works`)** or additional courses under **Education & Courses (`#courses`)**.

## Deploying to GitHub & Vercel

1. **Create a GitHub repository** on your account (`https://github.com/heissavage7`), e.g. `portfolio`.
2. **Push this folder to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/heissavage7/portfolio.git
   git push -u origin main
   ```
3. **Deploy on Vercel:**
   - Sign in to [Vercel](https://vercel.com) with your GitHub account.
   - Click **Add New → Project** and import your `portfolio` repository.
   - Keep **Framework Preset** as `Other` (no build command needed) and click **Deploy**.
   - Every future `git push` to `main` will automatically redeploy your live site.
