// Fade-up animation on scroll
const elements = document.querySelectorAll(
    "header, .hero, .intro, .card, .support, footer"
);

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-up");
            }
        });
    },
    { threshold: 0.15 }
);

elements.forEach(el => observer.observe(el));

// Subscription button logic
const subButtons = document.querySelectorAll(".sub-btn");

subButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        subButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        showToast(`Selected Plan: ${btn.innerText}`);
    });
});

// Toast notification
function showToast(message) {
    const toast = document.createElement("div");
    toast.innerText = message;

    Object.assign(toast.style, {
        position: "fixed",
        bottom: "30px",
        right: "30px",
        background: "#111827",
        color: "white",
        padding: "14px 22px",
        borderRadius: "50px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.35)",
        zIndex: "9999",
        fontSize: "14px",
        opacity: "0",
        transition: "0.3s"
    });

    document.body.appendChild(toast);
    requestAnimationFrame(() => (toast.style.opacity = "1"));

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Smooth scroll to top on reload
window.addEventListener("load", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
