// Run everything after DOM is ready
document.addEventListener("DOMContentLoaded", function () {

    // ================= SCROLL ANIMATION =================
    // Elements ko scroll par reveal karne ke liye
    function revealElements() {
        const elements = document.querySelectorAll(".fade-in, .zoom-in");
        elements.forEach(el => {
            const position = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (position < windowHeight - 80) {
                el.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", revealElements);
    revealElements(); // Initial call

    // ================= NAVBAR ACTIVE LINK =================
    const links = document.querySelectorAll("nav a");
    links.forEach(link => {
        link.addEventListener("click", function () {
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // ================= ACCORDION (Dropdown) =================
    const cards = document.querySelectorAll(".card:not(.no-click)");

    cards.forEach(card => {
        card.addEventListener("click", function (e) {
            // Check if card is already active
            const isActive = this.classList.contains("active");

            // Pehle sabhi cards se 'active' hatao (Optional: agar ek time par ek hi kholna ho)
            cards.forEach(c => c.classList.remove("active"));

            // Agar pehle active nahi tha, toh ab active kar do
            if (!isActive) {
                this.classList.add("active");
            }

            // Ripple Effect Trigger inside click
            createRipple(e, this);
        });
    });

    // ================= RIPPLE EFFECT FUNCTION =================
    function createRipple(event, element) {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // ================= SEARCH FUNCTIONALITY =================
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keyup", function() {
            let filter = this.value.toLowerCase();
            let allCards = document.querySelectorAll(".card");

            allCards.forEach(card => {
                let title = card.querySelector("h3") ? card.querySelector("h3").innerText.toLowerCase() : "";
                let details = card.querySelector(".details") ? card.querySelector(".details").innerText.toLowerCase() : "";
                
                if (title.includes(filter) || details.includes(filter)) {
                    card.style.display = ""; // Show
                } else {
                    card.style.display = "none"; // Hide
                }
            });
        });
    }
});

// ================= SCROLL PROGRESS BAR =================
window.addEventListener("scroll", function () {
    const progress = document.getElementById("progressBar");
    if (progress) {
        let winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        progress.style.width = scrolled + "%";
    }
});