# Hello Desktop

Project ini dibuat untuk mempelajari bagaimana satu website sederhana yang dibuat menggunakan **HTML, CSS, dan JavaScript** dapat dijalankan pada tiga environment yang berbeda, yaitu **Browser**, **Electron**, dan **Tauri**.

Melalui project ini, saya belajar bahwa Electron dan Tauri bukanlah pengganti HTML, CSS, dan JavaScript, tetapi merupakan runtime yang memungkinkan website dijalankan sebagai aplikasi desktop.

## Struktur Project

```text
.
├── index.html
├── style.css
├── script.js
├── main.js
├── preload.js
├── src-tauri/
└── package.json
```

## Cara Menjalankan

### Browser

Buka file `index.html` menggunakan browser.

### Electron

```bash
npm start
```

### Tauri

```bash
npm run tauri dev
```
