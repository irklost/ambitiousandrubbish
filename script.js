function setCopyright() {
    const el = document.getElementById("copyright");
    if (!el) {return};

    const year = new Date().getFullYear();
    el.textContent = `© ${year}`;
}

document.addEventListener("DOMContentLoaded", setCopyright);
