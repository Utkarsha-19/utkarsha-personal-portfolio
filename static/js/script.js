const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

// Small click feedback for internal page navigation.
// Each Flask route loads a separate HTML page.
document.querySelectorAll('a[href]').forEach((link) => {
    const target = new URL(link.href, window.location.href);
    if (target.origin === window.location.origin) {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            if (target.pathname === window.location.pathname) return;
            event.preventDefault();
            document.querySelector(".page-content")?.classList.add("leaving");
            setTimeout(() => {
                window.location.href = target.href;
            }, 160);
        });
    }
});

// Hide flash messages after a few seconds.
document.querySelectorAll(".flash").forEach((message) => {
    setTimeout(() => {
        message.style.opacity = "0";
        message.style.transition = "opacity .4s";
        setTimeout(() => message.remove(), 450);
    }, 4500);
});
