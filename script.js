const platform = document.getElementById("platform");
const runtime = document.getElementById("runtime");
const output = document.getElementById("output");
const button = document.getElementById("btn");

if ("__TAURI_INTERNALS__" in window) {

    platform.innerHTML = "🦀 Berjalan di Tauri";

    runtime.innerHTML = `
        HTML ✔ <br>
        CSS ✔ <br>
        JavaScript ✔ <br>
        Runtime : Tauri
    `;

}
else if (window.electron) {

    platform.innerHTML = "⚡ Berjalan di Electron";

    runtime.innerHTML = `
        HTML ✔ <br>
        CSS ✔ <br>
        JavaScript ✔ <br>
        Runtime : Electron
    `;

}
else {

    platform.innerHTML = "🌐 Berjalan di Browser";

    runtime.innerHTML = `
        HTML ✔ <br>
        CSS ✔ <br>
        JavaScript ✔ <br>
        Runtime : Browser
    `;

}

button.addEventListener("click", () => {
    output.innerHTML = "🚀 Hello dari JavaScript";
});

