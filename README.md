# Lime Red Web Calculator

An interactive, responsive, and mobile-friendly web calculator built to replace `LimeNewCalculator.xlsx`. It calculates **Lime Red Use** based on **Indican** level and a **Multiplier**.

This tool is designed to run directly in any web browser and is fully optimized for deployment on **GitHub Pages**.

## Features

- **Real-time Calculations:** Instantly computes results as you type or drag sliders.
- **Synced Sliders & Number Fields:** Drag sliders for quick changes or type precise values.
- **Quick Presets:** Quick-select buttons for common parameter configurations.
- **Calculation Log:** Save history records locally on your device (`localStorage` powered).
- **CSV Export:** Download your saved calculation history as a CSV file.
- **Theme Toggle:** Dark and Light mode support, respecting your system preferences automatically.
- **Responsive Layout:** Premium mobile-first design that looks beautiful on PCs, tablets, and phones.
- **Zero Dependencies:** Pure HTML, CSS, and Vanilla JavaScript—no build steps or external installations required.

## Formula

The calculation corresponds to the logic in the original `.xlsx` file:
```text
Lime Red Use = Indican * Multiplier
```
- *Default Indican:* `18.0`
- *Default Multiplier:* `15.0`
- *Default Lime Red Use:* `270.0`

---

## How to Run Locally

Since this app uses pure frontend technologies, you have two ways to run it:

### Option 1: Direct File Open (Easiest)
Simply double-click the [index.html](index.html) file in your file explorer. It will open in your default browser.
*Note: Some browser security policies limit `localStorage` or file URLs, so Option 2 is recommended for full log history and theme saving capabilities.*

### Option 2: Local Static Server (Recommended)
If you have Python installed, you can start a local development server.

1. Open your terminal (PowerShell, Cmd, or Bash) in this project folder.
2. Run the following command:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and go to: `http://localhost:8000`

---

## Deploying to GitHub Pages

GitHub Pages can host this project for free directly from your repository root. Follow these steps:

1. **Create a GitHub Repository:**
   Go to GitHub and create a new repository (e.g., `limered-calculator`).
2. **Push the Files:**
   Initialize Git, commit, and push these files to the main branch of your new repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Lime Red Calculator webpage"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Go to your repository page on GitHub.
   - Click on the **Settings** tab.
   - In the left sidebar, under "Code and automation", click **Pages**.
   - Under **Build and deployment** -> **Source**, choose **Deploy from a branch**.
   - Under **Branch**, select `main` and set the folder to `/ (root)`.
   - Click **Save**.
4. **Access Your Page:**
   In a minute or two, GitHub will display the site link at the top of the Pages settings page, which will look like:
   `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/`
