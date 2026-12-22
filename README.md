# Omkar Ashtekar — Backend Developer Portfolio

A clean, fast, zero-build-step portfolio website showcasing **Work Experience** (Capgemini / GE Aerospace), **Skills**, your flagship project **DocPulse** (with hover-to-play demo video support), **Engineering Blogs & Articles** (image card grid), and an **interactive Contact Form**.

## Quick Customization (in `data/portfolio.js`)

Everything lives in [data/portfolio.js](data/portfolio.js):

1. **Add your headshot portrait (blends right into the background):**
   - Place a transparent-background PNG portrait at `assets/profile.png` (recommended for the cleanest blend).
   - Set `portraitUrl: "assets/profile.png"` under `profile`.
2. **Add your exact GitHub / LinkedIn / X URLs:**
   - Update the `socials` array under `profile` and `githubUrl` under `DocPulse`.
3. **Toggle a project between Visible & Coming Soon:**
   - On any project object in `projects`, set:
     - `status: "visible"` — full live project card (hover video, `Explore`, `Source`).
     - `status: "coming-soon"` — amber `COMING SOON` badge, dimmed preview overlay, and disabled button.
4. **Add the DocPulse hover-to-play demo video:**
   - Place your recording at `assets/docpulse-demo.mp4` (or `.webm`).
   - Set `videoUrl: "assets/docpulse-demo.mp4"` on the `docpulse` project object.
   - Hovering over the DocPulse preview image will automatically fade in and play the video muted on a loop.
4. **Enable silent in-page Contact Form submission (optional):**
   - Create a free form endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
   - Paste it into `formEndpoint` in `data/portfolio.js`.
   - When left blank, submitting the form validates inputs and opens a pre-filled email draft to `odashtekar@gmail.com`.
5. **Add new Blog Posts:**
   - Append an object to `blogPosts` with a cover image in `assets/` (set `status: "Published"` or `"Upcoming"`).

## Folder Structure

```text
omkar-portfolio/
├── index.html
├── styles.css
├── app.js
├── data/
│   └── portfolio.js
├── assets/
│   ├── docpulse-preview.jpg
│   ├── blog-idempotency.jpg
│   ├── blog-postgres.jpg
│   └── blog-cloud.jpg
└── README.md
```

## Run Locally

- **Local server (recommended):**
  ```powershell
  python -m http.server 8000
  ```
  Open `http://localhost:8000` in Chrome or Edge.
- **Or right-click `index.html`** in File Explorer → **Open with** → **Chrome / Edge**.
