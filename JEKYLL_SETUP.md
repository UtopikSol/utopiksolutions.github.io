# Jekyll Multi-Language Setup Instructions

This guide explains how to **set up and use the Jekyll multi-language site** locally and on GitHub Pages.

## Quick Start

### Prerequisites

- Ruby 2.7+ ([install here](https://www.ruby-lang.org/en/downloads/))
- Bundler (`gem install bundler`)

### Local Development

```bash
# 1. Install dependencies
bundle install

# 2. Serve locally with Jekyll
bundle exec jekyll serve

# 3. Visit http://localhost:4000
```

The site will auto-rebuild when you change files.

---

## File Organization

### Language-Specific Pages

Each language has its own directory:

```
index.md             ← English homepage (/)
fr/index.md          ← French homepage (/fr/)
de/index.md          ← German homepage (/de/) - add this to support German
```

**Key:** Always set the language in Front Matter:

```yaml
---
layout: default
lang: en             ← English
---
```

or

```yaml
---
layout: default
lang: fr
permalink: /fr/      ← Must include for non-English
---
```

### Translations Data File

All text strings live in **`_data/translations.yml`**:

```yaml
nav:
  about:
    en: "About"
    fr: "À Propos"
```

To add a new language, add the language code to every key:

```yaml
nav:
  about:
    en: 'About'
    fr: 'À Propos'
    de: 'Über Uns'    ← Add German
```

---

## Using Translations in Templates

### Basic Usage

In `index.md`, `.html`, or layout files, use:

```liquid
{% include translate.html key="nav.about" %}
```

This fetches the translation for the **current page's language** (`page.lang`).

### Nested Keys

For deeper structures:

```liquid
{% include translate.html key="services.cloud.title" %}
```

Corresponds to:

```yaml
services:
  cloud:
    title:
      en: "Cloud Architecture"
      fr: "Architecture Cloud"
```

### Conditional Translations

```liquid
{% if page.lang == 'fr' %}
  <p>Version française</p>
{% else %}
  <p>English version</p>
{% endif %}
```

---

## Adding a New Language (Example: German)

### Step 1: Update `_config.yml`

```yaml
languages:
  - en
  - fr
  - de    ← Add here
```

### Step 2: Add German Translations to `_data/translations.yml`

For each key, add the `de` translation:

```yaml
nav:
  about:
    en: 'About'
    fr: 'À Propos'
    de: 'Über Uns'          ← Add
  services:
    en: 'Services'
    fr: 'Services'
    de: 'Dienstleistungen'  ← Add
```

### Step 3: Create `de/index.md`

```yaml
---
layout: default
lang: de
title: Startseite
permalink: /de/
---
```

Copy the content from `index.md` (the Liquid includes will auto-translate).

### Step 4: Rebuild

```bash
bundle exec jekyll serve
```

Visit `http://localhost:4000/de/` to see the German version.

---

## Language Switcher Component

The navbar includes a language switcher that:

1. Shows available languages
2. Highlights the current language
3. Links to translated versions

**Location:** `_includes/language-switcher.html`

It looks like:

```
EN | FR (current) | DE
```

Clicking "DE" takes you to the same page in German (`/de/`).

---

## Directory Structure Reference

```
utopiksolutions.github.io/
│
├── _config.yml
│   └─ (Language settings: en, fr, de)
│
├── _data/
│   └── translations.yml
│       └─ (All translation strings)
│
├── _includes/
│   ├── language-switcher.html
│   │   └─ (Renders language selection)
│   ├── translate.html
│   │   └─ (Fetches translations by key)
│   └── (other includes e.g., head, nav, footer)
│
├── _layouts/
│   └── default.html
│       └─ (Main layout, includes navbar with switcher)
│
├── index.md              ← English home (/)
├── fr/
│   └── index.md          ← French home (/fr/)
├── de/
│   └── index.md          ← German home (/de/)
│
├── privacy.html          (can be translated too)
├── terms.html
│
├── assets/
│   ├── styles.css
│   ├── main.js
│   └── og-cover.svg
│
├── Gemfile               (Ruby dependencies)
└── README.md
```

---

## Deploying to GitHub Pages

### Option A: Automatic (Recommended)

1. Push to GitHub:

   ```bash
   git add -A
   git commit -m "Add Jekyll multi-language setup"
   git push origin main
   ```

2. Go to **Settings → Pages → Source**
   - Branch: `main`
   - Folder: `/ (root)`
   - Click **Save**

3. GitHub automatically detects `_config.yml` and builds your Jekyll site.

4. Your site will be live at `https://username.github.io` in ~2-3 minutes.

### Option B: Manual Build (If Needed)

If GitHub Pages doesn't auto-detect:

1. Build locally:

   ```bash
   bundle exec jekyll build
   ```

2. Commit the `_site/` folder (usually ignored, but GitHub Pages needs it)
3. Push to GitHub

---

## Testing Translations

### Locally

```bash
bundle exec jekyll serve
```

Then visit:

- English: `http://localhost:4000/`
- French: `http://localhost:4000/fr/`
- German: `http://localhost:4000/de/`

Each page should show the proper language in:

- Navigation
- Buttons
- Section titles
- Form labels

### In Browser

Use DevTools to inspect rendered HTML:

```html
<!-- English page -->
<html lang="en">
  <nav><a href="#about">About</a> ← English</nav>
</html>

<!-- French page -->
<html lang="fr">
  <nav><a href="#about">À Propos</a> ← French</nav>
</html>
```

---

## Adding Translations for a New Section

### Step 1: Add Keys to `_data/translations.yml`

```yaml
faq:
  title:
    en: "Frequently Asked Questions"
    fr: "Foire Aux Questions"
    de: "Häufig Gestellte Fragen"
  item1:
    title:
      en: "What is your pricing?"
      fr: "Quel est votre prix ?"
      de: "Was ist dein Preis?"
```

### Step 2: Use in Templates

```liquid
<h2>{% include translate.html key="faq.title" %}</h2>

<details>
  <summary>{% include translate.html key="faq.item1.title" %}</summary>
  <!-- answer -->
</details>
```

### Step 3: Rebuild

```bash
bundle exec jekyll serve
```

All three languages will render correctly.

---

## SEO & hreflang

The `_layouts/default.html` includes hreflang links for search engines:

```html
<link rel="alternate" hreflang="en" href="https://example.com/" />
<link rel="alternate" hreflang="fr" href="https://example.com/fr/" />
<link rel="alternate" hreflang="de" href="https://example.com/de/" />
```

This tells Google that these pages are alternate language versions of the same content.

---

## Troubleshooting

### "Gem dependencies not found"

```bash
bundle install
```

### Jekyll not rebuilding on file changes

```bash
# Restart the server
Ctrl+C
bundle exec jekyll serve
```

### French page showing English text

1. **Check Front Matter:**

   ```yaml
   ---
   lang: fr    ← Must be 'fr'
   ---
   ```

2. **Check translation key exists:**

   ```bash
   grep -n "key_name:" _data/translations.yml
   ```

3. **Clear browser cache:** `Ctrl+Shift+Delete`

### Language switcher links broken

Ensure each page has correct Front Matter:

```yaml
---
layout: default
lang: en
---
```

or

```yaml
---
layout: default
lang: fr
permalink: /fr/
---
```

The `permalink: /fr/` is **required for French** home page.

---

## Customizing the Language Switcher

**Location:** `_includes/language-switcher.html`

To change styling or position:

```html
<div class="language-switcher">
  <!-- Modify CSS classes here -->
  <ul class="language-switcher__list">
    <!-- Change layout -->
  </ul>
</div>

<style>
  /* Customize appearance */
  .language-switcher__link {
    color: #0a4cff; /* Change color */
  }
</style>
```

---

## Next Steps

1. ✅ Run `bundle install` to set up Ruby dependencies
2. ✅ Run `bundle exec jekyll serve` to preview locally
3. ✅ Visit `http://localhost:4000/` and `http://localhost:4000/fr/`
4. ✅ Add more translations to `_data/translations.yml`
5. ✅ Create new language pages (e.g., `de/index.md`)
6. ✅ Push to GitHub and enable GitHub Pages

---

## Reference: Translation Lookup Chain

```
User visits /fr/index.html
  ↓
Jekyll renders fr/index.md (lang: fr set in Front Matter)
  ↓
Template uses: {% include translate.html key="nav.about" %}
  ↓
translate.html reads: page.lang = 'fr'
  ↓
Looks up: site.data.translations.nav.about.fr
  ↓
Returns: "À Propos"
  ↓
HTML renders: <a href="#about">À Propos</a>
```

---

**Questions?** Refer to [JEKYLL_I18N_GUIDE.md](JEKYLL_I18N_GUIDE.md) for detailed technical documentation.

Happy translating! 🌍
