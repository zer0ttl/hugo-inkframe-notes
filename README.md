# Inkframe Notes

A Hugo theme for personal sites and technical writing. It includes a compact homepage or a post index, color palettes and light and dark modes, syntax highlighting, article outlines, tags, archives, and search.

See the [changelog](CHANGELOG.md) for release history.

## Requirements

Use **[Hugo 0.170.1](https://github.com/gohugoio/hugo/releases/tag/v0.170.1) or later**. The theme uses plain CSS and JavaScript, so the extended Hugo build and Node.js are optional. Install Git and Go if you use Hugo Modules. The theme serves Red Hat Display and Red Hat Text locally. Font and motion library licenses are in `static/inkframe/`.

## Install

### Hugo Module

From your site's root, initialize a module if the site has no `go.mod` yet. Substitute your own module path.

```sh
hugo mod init github.com/your-account/your-site
```

Add the theme import to your site's Hugo configuration. If you already import a theme, replace that import. Keep any separate shortcode or content imports your site needs.

```toml
[module]
  [[module.imports]]
    path = "github.com/zer0ttl/hugo-inkframe-notes"
```

Pin the theme version and start the site.

```sh
hugo mod get github.com/zer0ttl/hugo-inkframe-notes@v0.4.0
hugo server
```

Commit your site's `go.mod` and `go.sum` for repeatable builds.

### Local checkout

Put the theme checkout at `themes/hugo-inkframe-notes` in your site and use this setting instead of a module import.

```toml
theme = "hugo-inkframe-notes"
```

From the root of a checkout named `hugo-inkframe-notes`, run the included example site.

```sh
hugo server --source exampleSite --themesDir ../..
```

Use the address printed by Hugo.

## Configure your site

Add these settings to your site's config. Set `mainSections` to the directories under `content/` that contain your posts. Use `["blog"]` if your posts live under `content/blog/`. Define a title in the section's `_index.md` so the section gets a readable page label.

```toml
title = "Example Notebook"

[pagination]
  pagerSize = 8

[taxonomies]
  tag = "tags"
  category = "categories"

[markup.highlight]
  noClasses = false

[params]
  description = "Notes about building and learning."
  mainSections = ["posts"]
  homeLayout = "grid"
  homeTitle = "Example Notebook"
  homeIntro = "Notes about building and learning."
  themeMode = "system"
  themePalette = "ivory"
  outlineLayout = "inline"
  copyrightHolder = "Example Author"

[[menus.main]]
  name = "Blog"
  pageRef = "/posts"
  weight = 10

[[menus.main]]
  name = "About"
  pageRef = "/about"
  weight = 20

[[menus.main]]
  name = "Archives"
  pageRef = "/archives"
  weight = 30

[[menus.main]]
  name = "Tags"
  pageRef = "/tags"
  weight = 40

[[menus.main]]
  name = "Search"
  pageRef = "/search"
  weight = 50
```

### Homepage and palettes

- `homeLayout = "grid"` shows recent posts and category links. The heading defaults to your site title.
- `homeLayout = "intro"` shows `homeTitle` (defaulting to the site title), `homeIntro`, and a pixel-art computer. Override `layouts/partials/terminal.html` to change the illustration. Set `params.brand` to override the hostname in the header. Add a `[[params.homeLinks]]` entry for each button, with a `label` and a `url`. For example:

  ```toml
  [params]
    homeLayout = "intro"
    homeIntro = "I write about the things I build and learn."

  [[params.homeLinks]]
    label = "Read the blog →"
    url = "/posts/"

  [[params.homeLinks]]
    label = "About me"
    url = "/about/"
  ```

- `themeMode` accepts `light`, `dark`, or `system`. `themePalette` accepts `ivory`, `sage`, `mist`, `lavender`, `sand`, or `rose`. A reader's selection overrides these defaults in their browser.
- The selected mode applies to blockquotes, highlighted code, and `hugo-notice` callouts when that shortcode module is installed.

### Articles and page labels

Add `tags`, `categories`, and a short `description` in post front matter. Each post preview shows its title, metadata, and description or summary. The entire preview links to the post. Tags appear below each article and link to their listings.

Previous and next post links appear below the article when available. They sit side by side on wider screens and stack on mobile.

Use `showToc: true` in a post's front matter to show an outline when the post has headings. You can also set `showToc = true` under site params and disable it for individual posts. Set `outlineLayout` to `inline` or `sidebar` in site params or a post's front matter. The right sidebar appears at desktop widths and moves above the content on narrow screens. Use `pageLabel: true` on a standalone page such as About to give it the same heading style as the list pages.

Use language names on fenced code blocks for syntax highlighting. Long lines scroll inside their block, and the Copy code button appears when the browser supports clipboard access. Clipboard access generally requires HTTPS or a loopback address.

### Share images

Set `images` in a post's front matter to choose the picture shown when someone shares its link. The theme uses the first entry.

```yaml
images:
  - "images/cover.png"
```

Use a path inside the post's page bundle, a path under `static/`, or a full URL. JPEG, PNG, WebP, and GIF files in the bundle are converted to JPEG and scaled down to fit 1200 by 1200 pixels. A landscape image around 1200 by 630 pixels suits most sites. The image doesn't appear in the post itself.

Pages without a usable image fall back to `shareImage` in site params, then to `static/android-chrome-512x512.png` if it exists. SVG files also fall back, because social sites don't display them.

### Archives, tags, and search

Create these content pages with the corresponding front matter. Directory bundles with an `index.md` also work.

| Content file | Front matter |
| --- | --- |
| `content/archives.md` | `title: Archives` and `layout: archives` |
| `content/search.md` | `title: Search` and `layout: search` |

The archive groups posts in your main sections by year. Search matches words in page titles, summaries, and text. Press `/` on any page to open the search dialog. The dialog and standalone search page load the same Hugo-generated index and require JavaScript. It does not require a JSON homepage output. Set `searchHidden: true` in front matter to exclude a page from search. Older sites using `layout: archive` can keep that layout name.

Set `placeholder` on the Search page if an example query would help readers.

The Tags page shows tag names and post counts in two columns, with one column at widths of 480px or less.

### Footer and licensing

The copyright year is set when Hugo builds the site. The copyright holder defaults to the site title. To display a license for your original blog writing, add your chosen license's name and URL:

```toml
[params.footerLicense]
  name = "CC BY-NC-SA 4.0"
  url = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
```

Omit this setting to keep just the copyright notice. The theme code is covered separately by the [MIT License](LICENSE).

The floating **Top** button appears at the lower right after the header scrolls out of view.

## Migrating an existing site

Keep your existing content, permalink, taxonomy, and mount settings. Keep imports that provide shortcodes still used by your posts. If your old theme required a JSON homepage output only for search, remove that output when you switch. Build the production site locally and check old URLs before deploying.

The [official Hugo Modules guide](https://gohugo.io/hugo-modules/use-modules/) explains versioning and local replacements. Article syntax colors are based on Hugo's `hugo gen chromastyles` output for `github` and `github-dark`. The theme enables class-based highlighting so syntax colors follow the selected mode.
