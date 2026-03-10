# Jekyll Multi-Language Support Guide

## Overview

This UtopikSolutions site uses **Jekyll with path-based URL structure** for multi-language support:

- **English**: `https://utopiksolutions.github.io/` and `https://utopiksolutions.github.io/index.html`
- **French**: `https://utopiksolutions.github.io/fr/` and `https://utopiksolutions.github.io/fr/index.html`

**No external plugins required** - this approach works perfectly with GitHub Pages in Safe Mode.

---

## Architecture

### File Structure

```
utopiksolutions.github.io/
├── _config.yml                 # Jekyll configuration with language settings
├── _data/
│   └── translations.yml        # All translation strings (centralized)
├── _includes/
│   ├── language-switcher.html  # Language toggle component
│   ├── translate.html          # Liquid filter for translations
│   └── [other includes]
├── _layouts/
│   └── default.html            # Main layout with Liquid for i18n
├── index.md                    # English homepage
├── fr/
│   └── index.md                # French homepage
├── assets/
│   ├── styles.css
│   ├── main.js
│   └── og-cover.svg
├── privacy.html                # Static pages (can be translated too)
├── terms.html
└── README.md
```

### Key Files Explained

#### 1. `_config.yml`

Defines language settings and Jekyll behavior:

```yaml
languages:
  - en
  - fr
default_language: en
```

This tells Jekyll which languages to support and which is the default.

#### 2. `_data/translations.yml`

Centralized translation data file. Structure:

```yaml
nav:
  about:
    en: "About"
    fr: "À Propos"
  services:
    en: "Services"
    fr: "Services"

hero:
  title:
    en: "Modern cloud, DevOps, and smart-industry solutions."
    fr: "Solutions cloud, DevOps et Industrie 4.0 modernes."

contact:
  form_name:
    en: "Full Name"
    fr: "Nom Complet"
```

**Benefits:**

- Single source of truth for all translations
- Easy to search and update translations
- No duplicate text in templates
- Scales well for many languages

#### 3. `_includes/translate.html`

Helper include to fetch translations from the YAML file:

```liquid
{% include translate.html key="nav.about" %}
```

This outputs the correct language version based on `page.lang`.

#### 4. `_includes/language-switcher.html`

Renders language toggle links that:

- Detect current page language
- Generate correct URLs for other languages
- Highlight the active language
- Include `hreflang` attributes for SEO

#### 5. `_layouts/default.html`

Main layout that:

- Sets `lang` attribute on `<html>` element
- Includes language switcher in navbar
- Uses `{% include translate.html %}` for all UI strings
- Sets up proper hreflang links for search engines

#### 6. Page Files (`.md`)

Each page specifies its language in Front Matter:

**index.md (English):**

```yaml
---
layout: default
lang: en
title: Home
---
```

**fr/index.md (French):**

```yaml
---
layout: default
lang: fr
title: Accueil
permalink: /fr/
---
```

The `lang: fr` sets the current page language, which the `translate.html` include uses to fetch the right translations.

---

## How the Translation System Works

### Flow Diagram

```
User visits page (e.g., /fr/index.html)
    ↓
Jekyll loads fr/index.md (lang: fr)
    ↓
Layout (default.html) renders with page.lang = 'fr'
    ↓
{% include translate.html key="nav.about" %}
    ↓
translate.html assigns current_lang = 'fr'
    ↓
Looks up site.data.translations.nav.about.fr
    ↓
Outputs: "À Propos"
```

### Example: Translating a String

**In \_data/translations.yml:**

```yaml
about:
  title:
    en: "What We Do"
    fr: "Ce Que Nous Faisons"
```

**In template (index.md or \_layouts/default.html):**

```liquid
<h2>{% include translate.html key="about.title" %}</h2>
```

**Output:**

- English page: `<h2>What We Do</h2>`
- French page: `<h2>Ce Que Nous Faisons</h2>`

---

## Adding a New Language

### Step 1: Update \_config.yml

```yaml
languages:
  - en
  - fr
  - de # Add German
default_language: en
```

### Step 2: Add Translations to \_data/translations.yml

```yaml
nav:
  about:
    en: "About"
    fr: "À Propos"
    de: "Über Uns" # Add German translation
```

Do this for every key in the YAML file.

### Step 3: Create Language-Specific Pages

Create `de/index.md`:

```yaml
---
layout: default
lang: de
title: Startseite
permalink: /de/
---
```

Copy the content from `index.md` (the Liquid variables will automatically use German translations).

### Step 4: Test

- Visit `http://localhost:8000/de/`
- Language switcher should show DE as active
- All text should be in German

---

## URL Structure

### Path-Based vs. Query Parameters

This implementation uses **path-based URLs** (best practice for SEO):

```
✅ Good (path-based):
/
/fr/
/de/

❌ Poor (query-based):
/?lang=en
/?lang=fr
```

**Why path-based is better:**

- Search engines treat them as separate pages
- Clean, semantic URLs
- Each page gets its own domain authority
- Works better for hreflang canonicalization

---

## Language Switcher

The language switcher appears in the navbar and shows available languages:

```html
EN | FR (current)
```

**Clicking a language link:**

1. Detects current page path
2. Swaps `/fr/` → `/` or `/` → `/fr/`
3. Preserves page structure (e.g., `/fr/about/` → `/about/`)

**Code:**

```liquid
{% assign current_lang = page.lang | default: site.default_language %}
{% for lang in site.languages %}
  {% if lang == current_lang %}
    <span>{{ lang | upcase }}</span>
  {% else %}
    {% assign other_url = '/' | append: lang | append: '/' | append: current_path %}
    <a href="{{ other_url }}">{{ lang | upcase }}</a>
  {% endif %}
{% endfor %}
```

---

## SEO Considerations

### Hreflang Links

The layout includes hreflang links for search engines to understand alternate language versions:

```html
<link rel="alternate" hreflang="en" href="https://example.com/" />
<link rel="alternate" hreflang="fr" href="https://example.com/fr/" />
<link rel="alternate" hreflang="de" href="https://example.com/de/" />
<link rel="canonical" href="https://example.com/fr/" />
```

This tells Google: "Hey, this French page is an alternate version of the English page."

### og:locale Meta Tag

For Open Graph (social sharing), you can add to the layout:

```liquid
<meta property="og:locale" content="{% if page.lang == 'fr' %}fr_FR{% elsif page.lang == 'de' %}de_DE{% else %}en_US{% endif %}" />
```

---

## Example: Adding a New Page

To create a bilingual "About Us" page:

### Step 1: Create English Version

**index.md sections** (already done).

### Step 2: Create French Version

**fr/index.md sections** (already done).

### Step 3: If Creating Separate Pages

**about.md (English):**

```yaml
---
layout: default
lang: en
title: About Us
---
<section class="about">
<h1>{% include translate.html key="about.title" %}</h1>
<!-- content -->
</section>
```

**fr/about.md (French):**

```yaml
---
layout: default
lang: fr
title: À Propos
permalink: /fr/about/
---
<section class="about">
<h1>{% include translate.html key="about.title" %}</h1>
<!-- same content -->
</section>
```

The Liquid will automatically pull French translations.

---

## Liquid Template Cheat Sheet

### Fetch a Translation

```liquid
{% include translate.html key="nav.about" %}
```

### Get Current Language

```liquid
{% assign current_lang = page.lang | default: site.default_language %}
{{ current_lang }}  <!-- outputs: en, fr, de, etc -->
```

### Loop Through All Languages

```liquid
{% for lang in site.languages %}
  {{ lang }}
{% endfor %}
```

### Conditional Based on Language

```liquid
{% if page.lang == 'fr' %}
  <p>C'est la version française</p>
{% else %}
  <p>This is the English version</p>
{% endif %}
```

### Nested Translation (3+ levels)

```yaml
services:
  cloud:
    title:
      en: "Cloud Architecture"
      fr: "Architecture Cloud"
```

```liquid
{% include translate.html key="services.cloud.title" %}
```

---

## Building and Deploying

### Local Development (with Jekyll)

```bash
# Install Jekyll
gem install jekyll bundler

# Serve locally
jekyll serve  # or bundle exec jekyll serve

# Visit http://localhost:4000
```

### GitHub Pages Auto-Build

Once you push to the `main` branch, GitHub automatically builds your Jekyll site.

**No additional configuration needed** - GitHub Pages detects the `_config.yml` file and builds accordingly.

---

## Troubleshooting

### "Translation key not found" or empty output

**Check:**

1. Is the key spelled correctly in the template?
2. Does the key exist in `_data/translations.yml`?
3. Is the language code correct in the YAML (en, fr, etc)?

**Example:**

```yaml
# ❌ Wrong: page.lang = 'eng' but only 'en' in YAML
# ✅ Right: use 'en' consistently
```

### Language switcher not showing

1. Ensure `_includes/language-switcher.html` is included in your layout
2. Check browser console for JS errors related to language-switcher

### French page showing English text

1. Verify `fr/index.md` has `lang: fr` in Front Matter
2. Check the translation key exists in `_data/translations.yml` for both `en` and `fr`
3. Clear browser cache and rebuild Jekyll

### Translations not updating

1. Jekyll caches builds. Stop and restart `jekyll serve`
2. Make sure you edited the correct language code in `_data/translations.yml`
3. Rebuild: `jekyll build`

---

## Best Practices

1. **Keep translations in sync** - Always update all language versions in `_data/translations.yml` at the same time
2. **Use consistent keys** - `nav.about`, not `navigation.about_us` or `nav_about`
3. **One translation per key** - Don't repeat text in multiple keys
4. **Test all languages** - Visit `/`, `/fr/`, etc. to verify output
5. **Use page.lang** - Never hardcode language in templates; use Liquid to fetch it dynamically
6. **Mirror page structure** - Keep `/en/about/` and `/fr/about/` structures identical
7. **Include hreflang** - For SEO, always include language alternate links

---

## Example: Complete Translation Keys Structure

```yaml
# Navigation
nav:
  home: { en: "Home", fr: "Accueil" }
  about: { en: "About", fr: "À Propos" }
  services: { en: "Services", fr: "Services" }

# Call-to-Action
cta:
  book_call: { en: "Book a call", fr: "Réserver un appel" }
  contact_us: { en: "Contact us", fr: "Nous contacter" }

# Hero Section
hero:
  title: { en: "Title Here", fr: "Titre Ici" }
  subtitle: { en: "Subtitle...", fr: "Sous-titre..." }

# Nested (3 levels)
services:
  cloud:
    title: { en: "Cloud Arch", fr: "Arch Cloud" }
    description: { en: "...", fr: "..." }
```

---

## Reference: \_config.yml Language Settings

```yaml
# Minimal config for multi-language
languages:
  - en
  - fr
  - de
default_language: en
```

This is all Jekyll needs. The translation lookup is done via Liquid helpers.

---

## Further Reading

- [Jekyll Documentation](https://jekyllrb.com)
- [Liquid Template Language](https://shopify.github.io/liquid/)
- [GitHub Pages & Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll)
- [hreflang Best Practices (Google)](https://support.google.com/webmasters/answer/189077)

---

**Happy translating! 🌍**
