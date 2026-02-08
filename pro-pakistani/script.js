// Dark/Light Mode Toggle
const darkToggle = document.getElementById("darkToggle");
darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    darkToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target){
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Image zoom on click
document.querySelectorAll('.card img, .hero img').forEach(img => {
    img.addEventListener('click', () => {
        img.style.transform = "scale(1.2)";
        setTimeout(() => img.style.transform = "scale(1)", 400);
    });
});

// Welcome message
window.onload = () => {
    console.log("Welcome to ProPakistani High-Class Website!");
};
