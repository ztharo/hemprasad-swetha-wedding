# Hemprasad & Swetha — Premium Wedding Invitation

A premium, mobile-first static wedding invitation for Hemprasad and Swetha. Hosted on GitHub Pages with no build step, backend, or package installation.

## Event details (preserved)

- Engagement: 13 December 2026, 6:30 PM
- Reception: 13 December 2026, 7:30 PM
- Wedding Muhurtham: 14 December 2026, 6:00 AM IST
- Venue: Anandha SengamalaThayar Thirumana Mandapam, Thiruvanthipuram, Tamil Nadu, India

## Premium design update

The visual system uses temple maroon (#5B0E1D), antique gold (#C9A24B), jasmine ivory (#FBF5E9), and restrained marigold and banana-leaf accents. It adds a translucent glass header and hero panel, Tamil blessing, CSS toran, drifting petals, arched couple-photo gallery, chapter indicator, animated kolam dividers, and calm scroll reveals.

Motion uses GSAP 3.12.5 and ScrollTrigger from cdnjs. If the CDN is unavailable, the page falls back to native scroll and IntersectionObserver fades. Visitors with `prefers-reduced-motion` do not receive parallax or large transitions.

## Files in the site root

- `index.html` — page content, social preview metadata, image references, event content, map link, RSVP markup
- `styles.css` — maroon/gold/ivory theme, glass layers, toran, mobile styles, arches and motion styling
- `script.js` — countdown, calendar download, venue address copy and RSVP message generation
- `interactions.js` — intro doors, event detail dialogs, music toggle, GSAP/ScrollTrigger sequences and chapter indicator

## Additional images to upload

Create an `assets` folder at the repository root and add these three WebP files:

| Exact path | Purpose |
|---|---|
| `assets/mandapam-bg.webp` | 1920 × 1080 desktop mandapam background (about 57 KB) |
| `assets/mandapam-bg-mobile.webp` | 900 × 1200 portrait crop for phones (about 24 KB) |
| `assets/og-wedding.webp` | 1200 × 630 WhatsApp/Open Graph share preview |

The site contains a fallback to the existing `pillar-hall-clean.webp` if a hero crop has not yet been uploaded. The background files are optimized crops of the neutral, no-people mandapam artwork already supplied with the original design materials; the maroon overlay, garland/toran, petals and lamp glow are layered in CSS. The four couple photographs remain in the repository root and are used in the personal gallery.

## Background music — selected YouTube Short

The selected audio is the YouTube Short “Kalyana Then Nila Flute Ringtone ✨ | Peaceful Melody …” by @Sleeep_Studio, provided by the couple:
- Original: https://youtube.com/shorts/YbJPEln-FtA
- The site uses the official YouTube embedded player in Privacy Enhanced Mode (youtube-nocookie.com). It does not download, extract, or host the copyrighted audio/video on GitHub.
- The player is created when the guest taps Open the Invitation (or Skip Intro) and requests autoplay at that moment. Browser settings or the YouTube video's embedding settings may still block autoplay or embedding; guests can press Play in the visible YouTube controls or open the original Short.
- The header MUSIC control pauses/resumes the track. Closing the mini-player stops playback.
- The actual license/rights for the Short's audio are controlled by its uploader and YouTube; embedding it is not a transfer of music rights.
## Configure the family WhatsApp number

Open `script.js` and find:

```js
const RSVP_WHATSAPP_NUMBER = "";
```

Replace the empty string with the family WhatsApp number including country code and digits only, without a plus sign, spaces or hyphens. Example format: `91XXXXXXXXXX`.

Until that value is supplied, RSVP retains the existing WhatsApp chooser behaviour (`wa.me/?text=...`) so the guest can choose the family contact. The static page does not store RSVP replies in a database; the guest must press Send in WhatsApp.

## Open locally

Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy / update on GitHub Pages

1. Open the repository and choose **Add file → Upload files**.
2. Upload the changed `index.html`, `styles.css`, `script.js`, `interactions.js`, and the new `assets` folder.
3. Choose **Commit changes**.
4. Open **Settings → Pages** and confirm **Deploy from a branch → main → /(root)**.
5. Open **Actions** and wait for the latest “pages build and deployment” workflow to show a green check.
6. Open https://ztharo.github.io/hemprasad-swetha-wedding/ and hard-refresh with Ctrl+F5.

## Accessibility and performance

- Responsive layouts include a small-screen layout for 375px widths.
- Gallery photographs are lazy-loaded; the hero image is eager/high-priority.
- New WebP hero images are below 100 KB each.
- Music uses `preload="none"` and plays only after a visitor taps the toggle.
- Keyboard focus, descriptive alt text, lightbox controls and reduced-motion behaviour are retained.

## Visual credits

The earlier supplied showcase design assets and their licenses are credited in the original showcase README: painted tower scan (Archéomatique / Sketchfab, CC BY-NC 4.0), Sky Lantern Pack (Bayboose / Sketchfab, CC Attribution), sky photo (Greg Zaal / Poly Haven, CC0), temple pillar scan (Zenodo, CC BY 4.0), Mahabalipuram wall relief (HAREX-STUDIO / Zenodo, CC BY-NC 1.0), Kutthu Vilakku model (nitheeshkumaarmv / Sketchfab, CC BY 4.0), and placeholder wedding photography via Unsplash. The four photographs of Hemprasad and Swetha were supplied for this site by the couple.

The new mandapam hero crops are based on the no-people pillar-hall reference image supplied in the original project files and processed to WebP. The OG share graphic uses the couple’s supplied photograph.
