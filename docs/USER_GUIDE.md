[English](USER_GUIDE.md) · [Русский](USER_GUIDE.ru.md) · [Cardchanter Studio](../README.md)

# Cardchanter Studio user guide

This guide covers the card editor in the public V6 Portable test build. See the [V1.0 overview](../README.md#four-editors-in-v10) for the planned first stable release with four editors.

## Download and start

1. Open the [V6 Portable release for Windows x64](https://github.com/GraelKain/Cardchanter-Studio/releases/tag/v6-test.1). Download the asset labelled **Cardchanter Studio V6 Portable.zip** and compare its SHA-256 with the release notes. GitHub stores the filename as `Cardchanter.Studio.V6.Portable.zip`.
2. Extract the whole ZIP to a new folder on a local drive. Run **Cardchanter Studio V6 Portable.exe**. The app works without installation, an account, or internet access for its main features. The test EXE is unsigned, so Windows may show a SmartScreen warning. Keep Windows protection enabled. If your system blocks the launch, use the feedback link below.
3. In the welcome screen, open a sample or choose **Create with wizard**. Select a size and orientation, pick a design, and preview the card. The design stays editable as layers. For a blank canvas, choose **Blank project**.
4. Choose English or Russian under **Interface language** on the welcome screen or in **Settings**. Some detailed panels and diagnostics are still in Russian.

## Open a V5 project

Save your work and close all copies of Cardchanter Studio. Back up the original `.ccht`, its backups, any linked resource folders, and your application profile under `%APPDATA%/gatekeeper`. Keep your old EXE if you may need to return to V5.

Open a **copy** through **File → Open project**. Check the layouts, artwork, and fonts, then save under a separate name using **File → Save as**. A project saved with V6-only features can require V6 to reopen. Use the pre-update backup if returning to V5.

## Build and style a deck

- Switch between **Table** and **Gallery** in **Card data**. Search, filter, and sort the visible records. Import a CSV or XLSX spreadsheet, review the preview, and map columns to fields. When applying an update, match on a stable key and review any conflicts.
- Bind a layer to a field in the template, then switch preview records. Use **Appearance presets** to change several layers based on a field such as rarity or faction. Try the supplied `border-archive.ccht`.
- Edit compatible properties across selected layers or copy formatting with the formatting brush. Use **This card's appearance** for changes to a single record.

## Save, recover, and move projects

Use **File → Save** to write the project. For a self-contained copy, embed the resources. If resources are linked, keep their folders with the project and relink moved files when prompted.

Autosave stores independent recovery snapshots in your local profile. Set the interval under **Settings → Autosave**. After an interruption, open **File → Project recovery**, select a snapshot, and choose **Recover a copy**. Save it under a new name.

## Export or print

- Select **Current card PNG** for a quick export. **Batch export → Advanced export…** offers PNG, JPEG, and WebP, plus DPI, quality, scope, filename patterns, and profiles.
- For print, open **Batch export → Print to PDF**. Set page size, copies, bleed, and crop marks. If the template has a back, choose duplex and try a proof pair. Print at actual size or 100% to check the result.

## Send feedback

Include the application version, Windows version, what you expected, and clear steps to reproduce the result. Share only a scrubbed screenshot or a synthetic example you can make public. [Open a feedback issue](https://github.com/GraelKain/Cardchanter-Studio/issues/new/choose)
