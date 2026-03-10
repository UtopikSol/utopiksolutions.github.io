# UtopikSolutions – Landing Site

Premium single-page landing site for UtopikSolutions (tech consulting firm). Built with pure HTML5, CSS3, and vanilla JavaScript-no frameworks, no build tools. Works out-of-the-box on GitHub Pages.

## 🚀 Quick Start

### 1. Enable GitHub Pages

1. Go to **Settings** → **Pages** (in your GitHub repository)
2. Under "Source", select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
3. Click **Save**
4. Your site will be live at `https://utopiksolutions.github.io` (or your custom domain)

Wait 1–2 minutes for GitHub to build and deploy.

### 2. View the Site Locally

#### Option A: Debug with F5 (Recommended in VS Code)

1. Open the project in VS Code
2. Press **F5** to start the local server and open the site in your browser with debugger
3. Set breakpoints, inspect elements, and debug JavaScript in real-time
4. Press Shift+F5 to stop the server

The `.vscode/launch.json` is pre-configured with two debug configurations:

- **Debug in Browser** (Chrome) – Opens with Chrome DevTools
- **Open in Default Browser** (Firefox) – Opens in Firefox with debugger

#### Option B: Manual Local Server

Open `index.html` directly in your browser, or serve it locally:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

Then visit `http://localhost:8000`

---

## 📝 Editing Content

All content is in **`index.html`**. Key sections:

### Logo & Branding

- **Line 62–68**: Logo mark (inline SVG). Change the "U" to your mark or upload an image.
- **Line 70**: Brand name `UtopikSolutions`

### Navigation

- **Lines 83–88**: Nav links. Add or remove links as needed.

### Hero Section

- **Lines 102–106**: Headline and subtitle (bilingual).
- **Lines 107–108**: CTA buttons.

### About Section

- **Lines 116–128**: English and French descriptions. Edit the paragraphs.

### Services

- **Lines 143–198**: Six service cards. Each has:
  - Icon (inline SVG)
  - Title
  - Description

  To add/remove services, duplicate or delete a `.service-card` block.

### Industries

- **Lines 213–226**: Four industry cards. Customize titles and descriptions.

### Approach (Timeline)

- **Lines 241–276**: Four timeline steps. Edit the content in each `.timeline__content` div.

### Highlights

- **Lines 291–329**: Four credibility highlights. Change icons, titles, and descriptions.

### Testimonials

- **Lines 344–356**: Three placeholder quotes. Replace with real testimonials.

### FAQ

- **Lines 371–411**: Five FAQ items. Each `<details>` element has:
  - `<summary>`: The question
  - `.faq__answer`: The answer paragraph

  Add more by copying an `<details>` block.

### Contact Form

- **Lines 426–447**: Form fields and action URL.
  - Replace `https://formspree.io/f/YOUR_FORM_ID` with your form backend (e.g., Formspree, Netlify Forms, or another service).
  - Or use a backend service of your choice.

### Case Studies

- **Lines 462–485**: Three placeholder tiles. Add real case studies later.

### Footer

- **Lines 490–515**: Footer links and copyright. Update the year and links.

---

## 🎨 Customizing Styles

All colors, spacing, and fonts are defined in **`assets/styles.css`** using CSS variables at the top:

### Colors

```css
--color-primary: #0a4cff; /* Blue */
--color-secondary: #01c28b; /* Green */
--color-accent: #ffb441; /* Gold */
--color-navy: #001629; /* Dark navy */
--color-white: #ffffff;
```

### Fonts

```css
--font-display: "Montserrat", "Poppins", sans-serif; /* Headings */
--font-body: "Inter", "Roboto", sans-serif; /* Body text */
```

### Spacing

```css
--spacing-md: 1rem; /* 16px */
--spacing-lg: 1.5rem; /* 24px */
--spacing-xl: 2rem; /* 32px */
/* ... and more */
```

Change any variable value at the top of `assets/styles.css` and it updates across the entire site.

### Dark Mode

The site automatically respects the user's system preference (`prefers-color-scheme: dark`). Users can also toggle with the moon/sun icon in the navbar. Preference is saved to `localStorage` under key `utopik-theme`.

To customize dark mode colors, edit the `@media (prefers-color-scheme: dark)` block in CSS.

---

## 🔧 JavaScript Interactions

All interactivity is in **`assets/main.js`**:

- **Mobile Menu**: Toggle via the hamburger button. Closes automatically when a link is clicked.
- **Smooth Scrolling**: All anchor links scroll smoothly (accounting for sticky navbar).
- **Theme Toggle**: Save user preference to `localStorage`.
- **FAQ Accordion**: Only one FAQ item open at a time (progressive enhancement).
- **Intersection Observer**: Lazy fade-in animations for cards on scroll.
- **Form Validation**: Basic client-side validation on the contact form.

No external dependencies-pure vanilla JavaScript.

---

## 📱 Responsive Design

The site is **mobile-first** and responsive:

- **Mobile**: Single column, stacked layout, hamburger menu.
- **Tablet** (768px+): Two columns, side-by-side layouts.
- **Desktop** (1024px+): Full grid layouts, sticky navbar.

Test on different devices using your browser's DevTools (F12 → Toggle device toolbar).

---

## 🌐 Accessible & SEO-Friendly

- ✅ **Semantic HTML5**: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- ✅ **ARIA labels**: Proper `aria-label`, `aria-expanded`, `aria-hidden` attributes.
- ✅ **Keyboard navigation**: Tab through links, buttons, and form fields.
- ✅ **Focus states**: Visual focus indicators on all interactive elements.
- ✅ **Color contrast**: WCAG AA compliant colors.
- ✅ **Meta tags**: Title, description, Open Graph, Twitter Card.
- ✅ **JSON-LD**: Structured data for search engines.
- ✅ **Lighthouse-friendly**: Preloaded fonts, lazy loading, proper image attributes.

---

## 🔐 Setting Up a Custom Domain

1. **Purchase a domain** (e.g., from Namecheap, GoDaddy, etc.)
2. **Create a `CNAME` file** in the root of your repo with your domain:
   ```
   utopiksolutions.com
   ```
3. **Point your domain** to GitHub Pages:
   - For name servers: Use GitHub's IP addresses (see [GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
   - For CNAME record: Point to `utopiksolutions.github.io`.
4. **Verify** the domain in your GitHub repository settings (Settings → Pages → Custom domain).

Wait 5–10 minutes for DNS to propagate.

---

## 📊 Adding Analytics

To add Google Analytics or similar, paste the script tag in the `<head>` of `index.html`:

```html
<!-- Google Analytics (GA4) -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "G-XXXXXXXXXX");
</script>
```

Replace `G-XXXXXXXXXX` with your GA4 measurement ID.

---

## 📧 Setting Up the Contact Form

The contact form uses **Formspree** (free service). To enable submissions:

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Copy your form ID (e.g., `f/abc123def456`)
4. In `index.html` (line 441), replace the `action` URL:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

Alternatively, use:

- **Netlify Forms** (if hosting on Netlify)
- **AWS Lambda** or **Firebase Cloud Functions** (custom backend)
- **Basin**, **StaticKit**, or other serverless form services

---

## 🖼️ og-cover.svg

The file `assets/og-cover.svg` is used for social sharing (Open Graph image). It's a 1200×630px SVG with:

- UtopikSolutions branding
- Key messaging
- Call-to-action

Edit the SVG directly in a text editor or design tool (Figma, Illustrator) to customize colors, text, or layout.

---

## 🏗️ Project Structure

```
utopiksolutions.github.io/
├── index.html               # Main landing page
├── assets/
│   ├── styles.css          # All styles (responsive, dark mode)
│   ├── main.js             # Vanilla JS (interactivity)
│   └── og-cover.svg        # Social sharing image (1200×630)
├── privacy.html            # Privacy policy (optional)
├── terms.html              # Terms of service (optional)
├── CNAME                   # Custom domain (optional)
└── README.md               # This file
```

---

## 🚀 Performance Tips

1. **Compress images**: Use tools like [TinyPNG](https://tinypng.com) or [Squoosh](https://squoosh.app).
2. **Minify CSS/JS**: Use online minifiers or build tools (optional-not critical for a small site).
3. **Test with Lighthouse**: Open DevTools (F12) → Lighthouse → Analyze. Aim for 90+.
4. **Enable caching**: GitHub Pages automatically sets appropriate cache headers.

---

## 🐛 Troubleshooting

### Site not live after push?

- Check **Settings → Pages** to ensure it's set to deploy from `main` root.
- Wait 2–3 minutes for GitHub to build.
- Check the "Actions" tab to see build status.

### Mobile menu not closing?

- Ensure `assets/main.js` is loading (check browser console for errors).
- Clear browser cache (Ctrl+Shift+Delete).

### Dark mode not persisting?

- Check if `localStorage` is enabled in your browser.
- Ensure `assets/main.js` is loaded.

### Form not sending?

- Verify the `action` URL in the form matches your Formspree form ID.
- Check browser console for errors.
- Test by submitting a dummy submission.

---

## 📚 Resources

- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [HTML5 Semantic Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [CSS Variables (Custom Properties)](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [WCAG Accessibility](https://www.w3.org/WAI/WCAG21/quickref/)
- [Formspree](https://formspree.io)
- [Google Fonts](https://fonts.google.com)

---

## 📄 License

This landing site is provided as-is for UtopikSolutions. Feel free to modify and customize as needed.

---

## 🎯 Next Steps

1. ✅ Deploy to GitHub Pages (Settings → Pages).
2. 📝 Edit content in `index.html`.
3. 🎨 Customize colors in `assets/styles.css`.
4. 📧 Set up contact form with Formspree.
5. 🌐 Add a custom domain (optional).
6. 📊 Set up analytics (optional).
7. 🧪 Test responsiveness and accessibility.
8. 🚀 Share your live site!

---

**Questions?** Refer to the inline comments in the HTML, CSS, and JS files. Each section is well-documented.

Happy building! 🎉
