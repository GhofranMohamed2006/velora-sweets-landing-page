# Velora Sweets 🍰

A responsive Arabic (RTL) landing page for **Velora Sweets**, an online shop for Eastern and Western desserts. Customers browse the menu and place orders directly through WhatsApp.

**Live demo:** https://velora-sweets-landing-page.vercel.app

## Features

- **Home:** welcome headline, hero visual, and a clear "Order Now" button
- **About Us:** short intro to the brand and its services
- **Products:** 11 desserts in two tabs (Eastern / Western), each with image, description, and price
- **Contact Us:** phone number and social links
- **WhatsApp ordering:** every "Order Now" button opens WhatsApp with a ready message containing the product name, plus a floating WhatsApp button
- **Responsive:** works on mobile, tablet, and desktop
- **Design:** midnight-blue and amber palette, Cairo font, RTL layout, subtle animations

## Products

| Eastern | Western |
|---|---|
| رموش الست | Cheesecake |
| كنافة | Tiramisu |
| بسبوسة | Brownies |
| أصابع زينب | Molten Cake |
| بلح الشام | Cinnabon |
| | Cookies |

## Tech Stack

HTML5 · CSS3 (Grid, Flexbox, CSS variables) · Vanilla JavaScript

## Project Structure

```
├── index.html      # page structure, styles, and scripts
├── assets/         # product images
└── README.md
```

## Run Locally

No build step needed. Open `index.html` in your browser, or serve the folder:

```bash
npx serve .
```

## Customization

All products live in the `P` array inside the `<script>` tag of `index.html`:

```js
{c:"e", n:"كنافة", d:"Description", p:"150 ج.م / 250 جم", e:"🥮", img:"assets/konafa.jpg", g:"#f3b96a,#d97b29"}
```

| Key | Meaning |
|---|---|
| `c` | category: `e` Eastern, `w` Western |
| `n` | product name |
| `d` | description |
| `p` | price |
| `e` | fallback emoji (shown if the image fails to load) |
| `img` | image path |
| `g` | fallback background gradient |

- **Phone number:** change the `PHONE` constant (international format, no `+`, e.g. `201201107430`).
- **Colors:** edit the CSS variables in `:root` at the top of the `<style>` block.
- **Social links:** replace the `href="#"` values in the Contact section.

## Deploy

Push to GitHub, then enable **Settings → Pages → Deploy from branch → main / root**.

## Author

Built by Ghofran.