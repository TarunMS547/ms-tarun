# Tarun M S — Professional Portfolio

A responsive, dependency-free personal developer portfolio built with HTML5, CSS3, and JavaScript.

## Files

```text
index.html          Main portfolio page
css/styles.css      Design system, layout, dark/light themes, responsive rules
js/main.js          Theme toggle, mobile menu, scroll reveal, active navigation
assets/favicon.svg  Site icon
firebase.json       Firebase Hosting configuration
```

## Run locally

Open `index.html` directly, or serve the folder locally:

```bash
python -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```

## Features

- Dark mode by default with a light mode toggle
- Theme preference saved in `localStorage`
- Mobile-first responsive layout
- Hamburger navigation for small screens
- Featured project cards and expandable project archive
- Scroll-reveal animations with reduced-motion support
- Accessible focus states, skip link, and semantic sections
- No external frameworks or libraries

## Deploy to Firebase Hosting

From this folder:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
```

When prompted:

- Use the existing `firebase.json`
- Set public directory to `.`
- Configure as a single-page app: `Yes`

Then deploy:

```bash
firebase deploy
```

Firebase will provide the hosting URL. A custom domain can be connected later from the Firebase Hosting console.

## Notes

- Project descriptions were drafted from the supplied titles and links.
- Certifications were omitted because none were provided yet.
- Project previews use styled CSS cards because no screenshots/images were available.
- The profile currently uses a `TM` monogram placeholder.
