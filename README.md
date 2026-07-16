# Max Traders — Website

A clean, modern, image-focused static website for a local shop or business.
Built with plain HTML5, CSS3 and vanilla JavaScript only — no frameworks,
no backend, no database. It is ready to host for free on **GitHub Pages**.

This is **not an e-commerce site**. There is no cart, checkout or login.
Customers contact the business directly through WhatsApp, phone or email.

---

## 1. Project folder structure

```
shop-website/
│
├── index.html          → Homepage
├── about.html           → About Us page
├── products.html         → Full product catalogue (search + filter)
├── gallery.html          → Photo gallery with lightbox
├── contact.html          → Contact page + form + map
├── README.md             → This file
├── favicon.ico           → Browser tab icon
│
├── css/
│   └── style.css         → All styling (design tokens at the top)
│
├── js/
│   └── script.js          → All interactivity (menu, slider, filters, etc.)
│
├── images/
│   ├── logo.png
│   ├── hero/               → 3 homepage slider images
│   ├── categories/         → 6 category card images
│   ├── products/           → 8 product images
│   ├── gallery/             → Gallery photos
│   └── about/               → Shop + owner/team photos
│
└── assets/
    ├── catalogue.pdf        → (add your own PDF here — see section 13)
    └── icons/
```

Every page links to `css/style.css` and `js/script.js` using **relative
paths**, so the whole folder can be moved, renamed, or uploaded anywhere
(including GitHub Pages) without breaking anything, as long as the folder
structure above is kept intact.

---

## 2. Opening the project in VS Code

1. Download or clone the `shop-website` folder to your computer.
2. Open **VS Code**.
3. Go to **File → Open Folder…** and select the `shop-website` folder.
4. You'll see the full file tree in the sidebar on the left.

---

## 3. Running it with Live Server

1. In VS Code, install the **"Live Server"** extension (by Ritwick Dey) from
   the Extensions panel (the icon with four squares in the sidebar).
2. Right-click `index.html` in the file tree.
3. Choose **"Open with Live Server"**.
4. Your default browser will open the site at an address like
   `http://127.0.0.1:5500/index.html`, and it will auto-refresh whenever you
   save a file.

---

## 4. How to replace the business name

The placeholder **"Max Traders"** appears in several places:

- Every `<title>` tag and meta description at the top of each HTML file
- The header logo text (`<span class="brand-text">`)
- The footer (`.footer-brand`)
- The homepage hero slides and About page
- The `LocalBusiness` JSON-LD schema in `index.html`

Use VS Code's **Find & Replace across files** (`Ctrl+Shift+H` / `Cmd+Shift+H`)
to replace `Max Traders` with your real business name in one pass.

---

## 5. How to replace product information

All product data lives in **one place**: the `PRODUCTS` array near the top
of `js/script.js` (search for `const PRODUCTS =`). Each product is a simple
object:

```js
{ id: 'p1', name: 'Your Product Name One', category: 'category-one',
  categoryLabel: 'Category One', image: 'images/products/product-1.jpg',
  description: 'Short description…', features: ['Point 1', 'Point 2', 'Point 3'] }
```

Edit the `name`, `category`, `categoryLabel`, `image`, `description` and
`features` values for each product. This single array automatically
populates both the "Featured Products" section on the homepage and the
full grid on `products.html` — you never need to edit the HTML product
cards directly.

To add a new product, copy one object and add it to the array (give it a
unique `id`). To remove one, delete its object.

Category filter buttons on `products.html` and the dropdown menu links in
the header use the same category keys (`category-one`, `category-two`,
`category-three`, `category-four`, `category-five`, `accessories`) — keep
these in sync if you rename a category.

---

## 6. How to replace images

Every image path is a plain relative path such as `images/products/product-1.jpg`.
To replace an image:

1. Save your new photo using the **exact same filename** as the one it
   replaces (e.g. `product-1.jpg`), OR
2. Use a new filename and update the matching `src="…"` attribute in the
   HTML (and in the `PRODUCTS` array in `js/script.js` for product photos).

The website is written so that it still looks correct even if some images
are temporarily missing (background colours and layout don't break), so you
can replace images gradually.

---

## 7. Recommended image dimensions

| Image type          | Recommended size (px) | Aspect ratio |
|----------------------|------------------------|--------------|
| Logo                  | 200 × 200               | Square       |
| Hero slider images     | 1920 × 1080             | 16:9         |
| Category card images    | 800 × 640               | 5:4          |
| Product images          | 800 × 600               | 4:3          |
| Gallery images (regular) | 800 × 520              | ~3:2         |
| Gallery images (tall)    | 800 × 1000             | 4:5          |
| About — shop photo        | 1100 × 800            | ~11:8        |
| About — owner/team photo   | 600 × 460             | ~4:3         |

---

## 8. How to compress images

Large images slow the site down. Before uploading, compress images with a
free tool such as:

- [squoosh.app](https://squoosh.app) — drag-and-drop, browser-based
- [tinypng.com](https://tinypng.com) — quick PNG/JPEG compression
- Export as **WebP** or **AVIF** where possible for the smallest file size,
  with a JPEG/PNG copy only if you need broader compatibility.

Aim to keep each photo under roughly 200 KB.

---

## 9. How to replace phone and WhatsApp numbers

There are two ways numbers appear on the site:

1. **In `js/script.js`** — at the very top of the file, edit:
   ```js
   const WHATSAPP_NUMBER = '918838724760'; // country code + number, no + or spaces
   const CALL_NUMBER = '+918838724760';
   ```
   Changing these two lines updates **every** floating button, hero button,
   and product "Enquire on WhatsApp" / "Call for Details" button across the
   entire site automatically.

2. **In the HTML files directly** — a few visible phone numbers (in the
   header "Call Now" button, footer, and Contact page) are written directly
   in the markup for SEO/readability. Search for `+918838724760` and
   `918838724760` across all `.html` files (`Ctrl+Shift+H`) and replace with
   your real number in both formats.

---

## 10. How to change colours

Open `css/style.css` and look at the `:root { … }` block at the very top.
Every colour used anywhere on the site is defined once there, for example:

```css
--color-primary: #1b2430;
--color-accent: #be7c3b;
```

Change a value once and it updates across the whole website. There are also
variables for fonts, spacing, border radius, container width and shadows in
the same block, each with a short comment explaining what it controls.

---

## 11. How to add the Google Maps embed

1. Go to [Google Maps](https://maps.google.com) and search for your
   business address.
2. Click **Share → Embed a map → Copy HTML**.
3. Open `contact.html`, find the comment `REPLACE GOOGLE MAP HERE`, and
   replace the existing `iframe`'s `src="…"` value with the `src` from the
   code you copied.

---

## 12. How to connect Formspree or Web3Forms

This is a static site with no backend, so the contact form currently just
shows an on-page confirmation message (see `initContactForm()` in
`js/script.js`). To make it send real emails:

**Option A — Formspree**
1. Create a free account at [formspree.io](https://formspree.io) and create
   a new form to get a unique endpoint URL.
2. In `contact.html`, add `action="https://formspree.io/f/yourFormID"` and
   `method="POST"` to the `<form id="contact-form">` tag.
3. Remove (or adjust) the `e.preventDefault()` line inside
   `initContactForm()` in `js/script.js` so the form submits normally.

**Option B — Web3Forms**
1. Get a free access key at [web3forms.com](https://web3forms.com).
2. Add a hidden input to the form: `<input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">`.
3. Set the form's `action` to `https://api.web3forms.com/submit` and
   `method="POST"`, and again adjust `initContactForm()` as above.

---

## 13. How to add a PDF catalogue

1. Save your catalogue PDF as `catalogue.pdf`.
2. Place it inside the `assets/` folder, so the path is `assets/catalogue.pdf`.
3. Both the "View Catalogue" and "Download Catalogue" buttons on the
   homepage already point to this path — no code changes needed.
4. If the file is missing, the buttons simply won't open anything; the rest
   of the page layout is unaffected.

---

## 14. How to upload the project from VS Code to GitHub

1. Create a new, empty repository on [github.com](https://github.com)
   (do **not** initialise it with a README).
2. In VS Code, open a terminal (**Terminal → New Terminal**) inside the
   `shop-website` folder.
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
   (Replace the URL with your actual repository URL.)

---

## 15. How to enable GitHub Pages

1. On GitHub, open your repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, select `main` and folder `/ (root)`, then **Save**.
5. After a minute or two, your site will be live at:
   `https://YOUR-USERNAME.github.io/YOUR-REPO/`

---

## 16. How to connect a custom domain

1. Buy a domain from any registrar (GoDaddy, Namecheap, Google Domains, etc.).
2. In your repository, go to **Settings → Pages → Custom domain** and enter
   your domain (e.g. `www.yourbusinessdomain.com`).
3. At your domain registrar, add a **CNAME record** pointing
   `www` to `YOUR-USERNAME.github.io`.
   For an apex domain (`yourbusinessdomain.com` without `www`), add the
   **A records** GitHub Pages provides in its documentation instead.
4. Back in GitHub Pages settings, tick **Enforce HTTPS** once the domain is
   verified (this can take a little time to propagate).

---

## Notes

- All content is placeholder/dummy content clearly marked with labels like
  "Max Traders" and comments like `REPLACE PHONE NUMBER HERE` —
  search for the word `REPLACE` across all files to find every spot that
  needs your real information before going live.
- All star ratings, reviews, and statistics (years of experience, customers
  served, etc.) are placeholders for demonstration and must be replaced
  with real figures.
- The site does not use a database or backend of any kind, so there are no
  server costs beyond optional custom-domain registration.
