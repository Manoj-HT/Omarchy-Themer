# 🎨 Omarchy Themer

A lightweight GTK4-based color scheme and wallpaper switcher for **Omarchy** (Arch-derived distribution).

It synchronizes color schemes across **Waybar** and **Walker**, and manages wallpapers using **mpvpaper** (supports live wallpapers only currently).

---

## 🧩 Features

* 🎨 Change color schemes for **Waybar** and **Walker**
* 🖼️ Manage wallpapers using **mpvpaper**
* ⚙️ TUI entry point via `app.sh` (shell script)

---

## 🧭 Planned / Future Features

* 🟢 OSD (On-Screen Display) color customization
* 🧱 Waybar layout & design editor
* 🔒 Hyprlock theming / customization

---

## ⚙️ Dependencies

Install required system packages and AUR helper (if not already):

```bash
sudo pacman -Syu git gtk4 mpv
# If you use an AUR helper such as yay:
yay -S mpvpaper
```

> If you use a different AUR helper (paru, trizen, etc.), replace `yay` with your helper of choice.

---

## 🚀 Installation

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/omarchy-themer.git
cd omarchy-themer
```

2. Make the TUI entry point executable (if needed):

```bash
chmod +x app.sh
```

3. Run the TUI:

```bash
./app.sh
```

---

## 🔧 Configuration — import styles

You must import the provided style files **after** your default imports so themer styles override defaults.

* **Waybar**

Add the following line *after* your default imports in your Waybar style file (commonly `~/.config/waybar/style.css` or wherever you keep it):

```css
@import "/full/path/to/omarchy-themer/theme-files/styles/waybar-styles.css";
```

* **Walker**

Add the following line *after* your default imports in your Walker style file (commonly `~/.config/walker/style.css`):

```css
@import "/full/path/to/omarchy-themer/theme-files/styles/walker-styles.css";
```

> Replace `/full/path/to/omarchy-themer/` with the actual path where you cloned this repository.

---

## 📁 Repo layout (example)

```
omarchy-themer/
├── theme-files/
│   └── styles/
│       ├── waybar-styles.css
│       └── walker-styles.css
├── app.sh         # TUI entry point (shell)
├── app.js         # GTK4 UI code
├── theme-list.js  # Register your themes here
├── ...            # Themes list
└── README.md
```

---

## ⚠️ Notes

* This project targets Omarchy (Arch-based) systems running Wayland compositors that use Waybar and Walker.
* `mpvpaper` is used to drive wallpapers; it requires `mpv` and may come from the AUR.
* Back up your existing style files before importing—this makes it easy to revert if needed.

---

## 🧪 Troubleshooting

* If changes do not appear immediately, reload/restart the affected programs (Waybar, Walker, compositor). Example for Waybar:

```bash
pkill -USR1 waybar  # or restart the bar process
```

* Verify `@import` path is correct and readable by the user running the bar/walker processes.

---

## ✅ Contribution

Contributions welcome. Create issues for bugs/feature requests and submit PRs for improvements.

---

## 📜 License

MIT License — see `LICENSE` for details.

---

⚠️ Disclaimer

All video and image files used within this project are for __temporary and non-commercial use__ only.
Full credit for any visual or media content goes to the __original creators__.
If you are a creator and wish to have your content removed or credited differently, please open an issue in this repository.