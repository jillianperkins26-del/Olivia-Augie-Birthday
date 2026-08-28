# The Birthday Social 🎉

A fun, modern RSVP website for Olivia (turning 5) and Augie (turning 3)'s joint birthday party.

It's a plain HTML/CSS/JS site — no build tools, no coding required to edit. Just three files:

- `index.html` — all the page content/text
- `css/style.css` — all the colors, fonts, spacing
- `js/script.js` — the countdown date and the RSVP form connection

---

## 1. Connect the RSVP form (2 minutes, no code)

RSVP submissions need somewhere to go. The simplest option — **Formspree** — is already wired up, you just need to plug in your own form ID:

1. Go to **[formspree.io](https://formspree.io)** and sign up for a free account (100 submissions/month free).
2. Click **"+ New Form"**, name it something like `Birthday Social RSVPs`.
3. Formspree will give you a form endpoint that looks like:
   `https://formspree.io/f/mabcwxyz`
4. Open **`js/script.js`** in any text editor, and find this line near the top:
   ```js
   const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
   ```
5. Replace `YOUR_FORM_ID` with your real form ID (everything after `/f/`), save, and re-upload/redeploy the site.
6. Send yourself a test RSVP from the live site to confirm it arrives.

**Where to see submissions:** every RSVP will show up in your Formspree dashboard at formspree.io, AND Formspree will automatically email each submission to the address you signed up with — so you don't even need to log in to see who's coming. You can also export everything to a spreadsheet (CSV) from the Formspree dashboard.

Until you complete this step, the RSVP form will show a friendly reminder message instead of submitting — so nothing gets silently lost.

---

## 2. Put the site online (free, ~2 minutes)

The easiest option since this is already on GitHub is **GitHub Pages**:

1. In your GitHub repo, go to **Settings → Pages**.
2. Under "Build and deployment", set **Source** to "Deploy from a branch".
3. Choose the branch this site lives on (once merged, usually `main`) and folder `/ (root)`, then Save.
4. GitHub will give you a live link like `https://yourusername.github.io/olivia-augie-birthday/` within a minute or two — that's the link to share with guests!

(Any other free static host — Netlify, Vercel, Cloudflare Pages — also works great by just dragging the folder in, if you'd rather use one of those.)

---

## 3. Editing the text

Everything guests see is plain text inside `index.html`, organized into clearly labeled sections with comments like:

```html
<!-- ============================================================
     HERO SECTION
     EDIT: event title, kid names/ages, date/time/location, tagline
============================================================= -->
```

Just find the section you want to change and edit the text between the tags — you don't need to touch anything else.

A few specific spots you'll likely want to edit:

- **The socks note**: search `index.html` for `<!-- EDIT: socks note -->` — the line right below it is easy to reword or delete.
- **The countdown/party date**: open `js/script.js` and edit the `PARTY_DATE` line at the top.
- **Get Directions button**: currently links to a Google Maps search for "Bouncing Bears Spring TX". If you'd like it to point to an exact address instead, replace the link's `href` with your own Google Maps link (open the location in Google Maps → Share → Copy link).

## 4. Editing colors/fonts (optional)

All colors live as named variables at the very top of `css/style.css` (e.g. `--cobalt`, `--hotpink`, `--lime`) — change a value once there and it updates throughout the whole site.

---

Enjoy the party! 🥳
