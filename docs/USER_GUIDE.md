[English](USER_GUIDE.md) · [Русский](USER_GUIDE.ru.md) · [Cardchanter Studio](../README.md)

# Cardchanter Studio user guide

This guide covers the card editor in Cardchanter Studio V1.0. For installation, updating, and opening the included sample, see the [setup guide](QUICKSTART.md).

## Download and start

1. Choose Installer or Portable for Windows x64 and follow the [setup guide](QUICKSTART.md).
2. In the welcome screen, open a sample or choose **Create with wizard**. Select a size and orientation, pick a design, and preview the card. The design stays editable as layers. For a blank canvas, choose **Blank project**.
3. Choose English or Russian under **Interface language** on the welcome screen or in **Settings**.

## Open an older project

Save your work and close all copies of Cardchanter Studio. Back up the original `.ccht`, its backups, any linked resource folders, and your application profile under `%APPDATA%/gatekeeper`.

Open a **copy** through **File → Open project**. Check the layouts, artwork, and fonts, then save under a separate name using **File → Save as**. Keep the original if you still need to open it in an older version.

## Build and style a deck

- Switch between **Table** and **Gallery** in **Card data**. Search, filter, and sort the visible records. Import a CSV or XLSX spreadsheet, review the preview, and map columns to fields. When applying an update, match on a stable key and review any conflicts.
- Bind a layer to a field in the template, then switch preview records. Use **Appearance presets** to change several layers based on a field such as rarity or faction. The V1.0 download includes the editable `ash-watch.ccht` sample.
- Edit compatible properties across selected layers or copy formatting with the formatting brush. Use **This card's appearance** for changes to a single record.

## Save, recover, and move projects

Use **File → Save** to write the project. For a self-contained copy, embed the resources. If resources are linked, keep their folders with the project and relink moved files when prompted.

Autosave stores independent recovery snapshots in your local profile. Set the interval under **Settings → Autosave**. After an interruption, open **File → Project recovery**, select a snapshot, and choose **Recover a copy**. Save it under a new name.

## Export or print

- Select **Current card PNG** for a quick export. **Batch export → Advanced export…** offers PNG, JPEG, and WebP, plus DPI, quality, scope, filename patterns, and profiles.
- For print, open **Batch export → Print to PDF**. Set page size, copies, bleed, and crop marks. If the template has a back, choose duplex and try a proof pair. Print at actual size or 100% to check the result.

## Send feedback

Include the application version, Windows version, what you expected, and clear steps to reproduce the result. Share only a scrubbed screenshot or a synthetic example you can make public. [Open a feedback issue](https://github.com/Unauthorized-Alchemy/Cardchanter-Studio/issues/new/choose)
