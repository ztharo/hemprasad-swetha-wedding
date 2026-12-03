# Hemprasad & Swetha — Wedding Invitation Website

A responsive, mobile-first static wedding invitation inspired by the supplied `vikram-nila-wedding-showcase` design brief and screenshots.

## Open locally

1. Extract this folder.
2. Open `index.html` in a modern browser.
3. For the smoothest experience, serve the folder with a local static server (for example `python -m http.server 8000`) and open `http://localhost:8000`.

No build step or package installation is required.

## Included interactions

- Responsive navigation and section links
- Live countdown to the wedding muhurtham (14 December 2026, 6:00 AM IST)
- Downloadable `.ics` calendar file with the three supplied event start times
- Google Maps search/directions link for the supplied venue name
- Copy venue address
- Gallery lightbox with keyboard and touch support
- RSVP form that creates a message and opens WhatsApp's share/chat chooser, plus a copy-message fallback

## Important RSVP note

This is a static site. It does **not** send replies to a private database or store guest responses on a server. Guests choose the family contact in WhatsApp and send the prefilled message themselves. To collect RSVPs automatically, connect a form backend (for example a hosted form service or your own API) before sharing the invitation publicly.

## Update the invitation

Edit `index.html` for names, Tamil copy, event details and venue. Edit the `weddingInstant`, calendar events, and `addressText` values in `script.js` when changing the date or location. Theme, spacing, and responsive rules are in `styles.css`.

## Deploy on GitHub Pages

1. Create a new branch or repository where you have write access.
2. Upload the contents of this folder to the repository root (the `index.html` file must be at the root).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub Pages will display the public site URL after deployment completes.

The connected GitHub app in the earlier conversation was read-only, so this package is provided for upload by an account with repository write permission.

## Design reference and visual credits

The included image assets are web-optimized, cropped versions of neutral scenes from the screenshots in the user-supplied `vikram-nila-wedding-showcase` ZIP. Scenes carrying the original couple names, different venue name, or different event date were excluded. The original reference README credits the painted tower scan (Archéomatique / Sketchfab, CC BY-NC 4.0), Sky Lantern Pack (Bayboose / Sketchfab, CC Attribution), sky photo (Greg Zaal / Poly Haven, CC0), temple pillar scan (Zenodo, CC BY 4.0), Mahabalipuram wall relief (HAREX-STUDIO / Zenodo, CC BY-NC 1.0), Kutthu Vilakku model (nitheeshkumaarmv / Sketchfab, CC BY 4.0), and placeholder wedding photography via Unsplash. See the original showcase README and links for full attribution details. The gallery clearly labels these as design-reference scenes, not personal photos of Hemprasad and Swetha.

The original 3D Next.js / React Three Fiber implementation described in the reference is not present in the supplied ZIP. This deliverable is a lightweight static adaptation, not a recreation of that original 3D engine.
