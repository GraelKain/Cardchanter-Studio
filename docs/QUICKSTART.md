[English](QUICKSTART.md) · [Русский](QUICKSTART.ru.md) · [Cardchanter Studio](../README.md)

# Getting started with Cardchanter Studio V1.0

Cardchanter Studio is developed by [Unauthorized Alchemy](https://github.com/Unauthorized-Alchemy). Build 1.0.0 is available for Windows x64. Installation and export were tested on Windows 11 x64. Editing and export work offline without an account.

1. Download the Installer or Portable ZIP. Compare the archive’s SHA-256 with the checksum in the release. [Cardchanter Studio V1.0](https://github.com/Unauthorized-Alchemy/Cardchanter-Studio/releases/tag/v1.0.0)
2. **Installer.** Extract the ZIP in full. Run `Cardchanter Studio 1.0.0 Installer.exe`, choose an installation folder, and start Cardchanter Studio from the Start menu. Windows may offer a choice of app for `.ccht` files.
3. **Portable.** Extract the ZIP into its own folder and run `Cardchanter Studio 1.0.0 Portable.exe`. It uses the standard Windows profile for the app.
4. Choose **File → Open Project** and open `ash-watch.ccht` from the archive. Use **Save As** to create an editable copy. The sample includes cards, tokens, a board, and a character sheet.

The executables are unsigned. Windows may display a warning. Keep Windows security enabled. Check **Help → About** for version 1.0.0.

## Updating

Close the app and back up your projects, linked resources, and `%APPDATA%\gatekeeper` profile. For Installer, use the same installation scope and folder. For Portable, extract the new ZIP into a separate folder. The uninstaller retains the user profile. Keep projects outside the installation folder.

When opening an older project in V1.0, start from a copy. Keep the original if you still need to open it in an older version. [Card editor guide](USER_GUIDE.md) · [Report an issue](https://github.com/Unauthorized-Alchemy/Cardchanter-Studio/issues/new/choose)
