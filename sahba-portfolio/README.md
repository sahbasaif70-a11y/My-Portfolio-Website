# Sahba Saif — Portfolio

Animated, responsive portfolio. Plain HTML, CSS aur JavaScript. Koi install ya build nahi.

## VS Code mein chalana
1. ZIP extract karein, VS Code mein **File > Open Folder**.
2. Extension **Live Server** install karein.
3. `index.html` par right click > **Open with Live Server**.

## Apni cheezein lagana (`js/config.js`)
- Hero picture badalne ke liye `assets/hero.jpg` replace karein (clickable icons ki jagah `index.html` mein set hai).
- `github` mein username likhein: public repositories live aa jati hain (forks ke baghair, 8 tak).
- LinkedIn link, experience aur certifications yahin likhein.

## GitHub par upload aur live karna
GitHub par khali repository banayein, phir folder ke terminal mein:

    git init
    git add .
    git commit -m "Portfolio website"
    git branch -M main
    git remote add origin https://github.com/USERNAME/portfolio.git
    git push -u origin main

Live: repository **Settings > Pages > Deploy from a branch > main / (root)**.

Tech icons: [Devicon](https://devicon.dev) (license `assets/icons/LICENSE-devicon.txt`).
