[English](CHANGELOG.md) · [Русский](CHANGELOG.ru.md) · [Cardchanter Studio](README.md)

# Changelog

## V1.0 · 1.0.0

- First stable Windows x64 release with [Installer and Portable distributions](https://github.com/Unauthorized-Alchemy/Cardchanter-Studio/releases/tag/v1.0.0).
- The four editors share a local project. The Ash Watch is included as a demonstration project.
- Added an About dialog with the application version and configured the Installer to open associated `.ccht` project files.
- Theme and print preferences persist across sessions. The uninstaller removes its own file association and preserves another application’s registration.

## After V1 RC · earlier development

- Added a hexagon as a geometric layer shape, with a regular hexagon as its default proportions.

## V1 RC · limited testing

V1 RC brought together the card, token, board, and character sheet editors in a candidate prepared for limited testing.

- All four component types can share one local project, including its resources and autosave snapshots. A packaged RC was used to create, save, reopen, and export a mixed project in PNG and PDF.
- Inline images support separate left and right offsets. Negative offsets let adjacent images overlap.
- Refined compact card-table editing and fixed inconsistent card PNG output after reopening projects.

## V9 · character sheets

- Multi-page templates, per-character values, and blank or filled output in PNG and PDF.
- Editable stats, checkboxes, tracks, mark grids, and tables, plus automatic section layout, a starter A4 template, and reusable library blocks and sections.

## V8 · boards and card data

- Board editor with image backgrounds, square and hex grids, grid alignment, tile painting, zones, tracks, and markers.
- Board PNG export with DPI selection and tiled print PDF with overlap and assembly markings.
- CSV and XLSX export of card data and updates matched by key, plus vertical text alignment and clearer layout controls.

## V7 · tokens

- Seven token shapes with editable fronts and backs, named variants, and quantities.
- Transparent PNG for individual tokens and sets. Print layouts for mixed token runs with bleed, cut outlines, and duplex PDF and printable PNG sheets.

## V6 Portable · public test

[Windows x64 download and release notes](https://github.com/Unauthorized-Alchemy/Cardchanter-Studio/releases/tag/v6-test.1)

- Card creation wizard with editable starter designs and a blank-canvas option.
- Data-driven appearance presets, bulk layer editing, and a formatting brush.
- Card gallery and optional table thumbnails with search, filters, and sorting.
- Autosave and recovery as a separate copy.
- PNG, JPEG, and WebP export with DPI, quality, filename patterns, reusable profiles, and an option to export only changed cards.
- Live English and Russian switching for the main workflows. Some detailed screens and diagnostics remain in Russian.

## V5

- Shape masks, gradients and texture fills, effects, and SVG artwork.
- Text autofit, adaptive layout, and position links. Shared styles, a project palette, and data-driven appearance and visibility.
- Card backs, duplex PDF, print proofs, and bleed. A local component library, workspace layouts, and find and replace.

## V4 Test Portable · 26 November 2026

Earlier Windows x64 test build.

- Canvas zoom up to 1000% and copy, paste, and duplication of elements or groups across templates in a project.
- Underline, strikethrough, and bold/italic handling for mixed text styles.
- External and embedded resources, self-contained copies, unpacking, and relinking missing assets.
- Updated silver-lavender light theme, outer shadows, and glow.
- Fixed caret position after applying inline formatting.
