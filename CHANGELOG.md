# Changelog

## [0.4.0]

### Added

- Use the first `images` entry in a post's front matter as its social share image. Pages without one keep the site's share image.

## [0.3.0]

### Changed

- Redesign the intro homepage with a pixel-art computer that grins in dark mode. Set `params.brand` to customize the header or override `layouts/partials/terminal.html` to replace the illustration.
- Keep `homeLayout = "grid"` as the setting for recent posts, now displayed in rows. Refresh archives, tags, and search results, and narrow the article column.
- Serve Red Hat Display and Red Hat Text locally and respect reduced-motion preferences.

### Added

- Add a skip link, keyboard-accessible mobile navigation, compact theme controls, and a footer RSS link.
- Add canonical URLs and page-specific social sharing metadata.

### Fixed

- Make the **All** filter return to the current post section and keep heading permalinks with the last word on narrow screens.

## [0.2.0]

### Added

- Open full-text search from the navbar or by pressing `/`. The standalone search page shares the same index.
- Share direct links to article headings and archive years. Archive years show post counts.

### Fixed

- Keep the navbar compact across desktop and mobile widths.

## [0.1.4]

- Style previous and next post links like blog previews, with thin dividers and underlined titles. Stack the available links on smaller screens.

## [0.1.3]

- Remove the default Search placeholder. Sites can still set a custom example in the Search page’s front matter.

## [0.1.2]

### Changed

- Use clear page headings and simpler post previews with the title before the metadata.
- Show archives and tag counts as ruled lists. Tags use two columns on wider screens.
- Align article prose to the start of each line.
- Shorten the footer license text and keep the floating **Top** button as the way back up the page.

### Fixed

- Keep the floating **Top** button inside the right edge of the site frame on desktop and mobile.
- Apply the selected light or dark mode to blockquotes, code blocks and copy controls, notice callouts, and filter and pagination hover states.
- Improve the contrast of keywords, built-ins, and errors on highlighted code lines.

## [0.1.1]

- Replace the separate Copy code button with an icon inside each code block and retain accessible copy feedback.

## [0.1.0]

- Initial release with two homepage layouts, light and dark palettes, archives, tags, search, article outlines, and syntax highlighting.

[0.4.0]: https://github.com/zer0ttl/hugo-inkframe-notes/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/zer0ttl/hugo-inkframe-notes/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/zer0ttl/hugo-inkframe-notes/compare/v0.1.4...v0.2.0
[0.1.4]: https://github.com/zer0ttl/hugo-inkframe-notes/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/zer0tl/hugo-inkframe-notes/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/zer0ttl/hugo-inkframe-notes/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/zer0ttl/hugo-inkframe-notes/releases/tag/v0.1.1
[0.1.0]: https://github.com/zer0ttl/hugo-inkframe-notes/tree/v0.1.0
