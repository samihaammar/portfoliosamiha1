document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Merci pour votre message. Je vous répondrai bientôt.");
    this.reset();
});
const elements = document.querySelectorAll(".project-card, .skill");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

elements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});
