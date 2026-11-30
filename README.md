[English](README.md) · [Русский](README.ru.md)

<img src="site/assets/branding/cardchanter-app-512.png" width="112" height="112" alt="Original Cardchanter Studio app icon" />

# Cardchanter Studio

An offline visual editor for cards and components for tabletop games. Build a template, fill it from a spreadsheet, and export a deck as PNGs or PDF print sheets.

[Website](https://graelkain.github.io/Cardchanter-Studio/) · [Showcase](SHOWCASE.md) · [User guide](docs/USER_GUIDE.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Terms of use](TERMS.md)

## Editor

**Dark theme** · [Open full-size screenshot](site/assets/screenshots/editor-dark.png)

![Cardchanter Studio in dark mode with a card, layer list, and properties panel](site/assets/screenshots/editor-dark.png)

**Light theme** · [Open full-size screenshot](site/assets/screenshots/editor-light.png)

![Cardchanter Studio in light mode with an illustrated card and the text inspector](site/assets/screenshots/editor-light.png)

## Showcase

<a href="site/assets/showcase/04-sci-fi.png"><img src="site/assets/showcase/04-sci-fi.png" width="145" alt="Mira Ort, a science-fiction character card" /></a>
<a href="site/assets/showcase/01-dark-fantasy.png"><img src="site/assets/showcase/01-dark-fantasy.png" width="145" alt="Eclipse Seal, a dark fantasy ritual card" /></a>
<a href="site/assets/showcase/05-modern-minimalism.png"><img src="site/assets/showcase/05-modern-minimalism.png" width="145" alt="Change of Pace, a minimalist action card" /></a>

[See all five cards and open the original PNGs](SHOWCASE.md).

## What you can do

- Design cards at custom sizes with a visual canvas, layers, groups, alignment guides, and undo/redo.
- Reuse one template across many records, combine several templates in a project, and override selected details on individual cards.
- Import CSV and XLSX, map columns to card fields, and review changes when reimporting by a stable record key.
- Use local TTF/OTF fonts, rich text, inline icons, resource aliases, and project variables.
- Save editable components to a local library and insert independent copies. Apply textures, gradients, shadows, and glow.
- Keep assets embedded in a portable `.ccht` project or linked as external files. A self-contained copy includes its resources.
- Export individual cards or batches as PNG. Build PDF print sheets with layout, bleed, and crop marks.

## Platform and status

Cardchanter Studio is **freeware and closed source**. This repository is the official channel for Windows builds, updates, documentation, and feedback. Public distribution consists of ready-to-run builds. The editor, project files, and exports work locally without an account or internet connection.

**V4 Test Portable** is an internal Windows x64 test build. Public downloads and updates will appear in [GitHub Releases](https://github.com/GraelKain/Cardchanter-Studio/releases). To report a bug or suggest a feature, [open an issue](https://github.com/GraelKain/Cardchanter-Studio/issues/new/choose).

The validated desktop environment is Windows 11 Pro x64. Minimum hardware requirements and other platforms are pending validation.

## Technology

The desktop app uses Electron, React, TypeScript, Vite, and Konva. The document model and edit history are separate from the UI. The canvas preview and exports share rendering logic. Desktop project files are handled through an isolated Electron preload.

In one off-screen Electron QA run on Windows 11 Pro x64 (build 26300, Ryzen 5 9600X, 32 GiB RAM, RTX 5070, NVMe SSD), 20 illustrated cards exported in **1.96 s to PNG** and **2.93 s to a four-page PDF**. A separate PNG run for 150 hero cards took **8.55 s**. Timing ran from the UI action to output verification. The larger collection used shared artwork. These measurements describe those workloads and that machine.
