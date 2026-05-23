// ================= SCROLL ANIMATION =================
function revealElements() {
    const elements = document.querySelectorAll(".fade-in, .zoom-in");

    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;

        if (position < window.innerHeight - 80) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealElements);


// ================= LOAD ANIMATION =================
window.addEventListener("load", () => {
    document.querySelectorAll(".fade-in, .zoom-in").forEach(el => {
        el.classList.add("visible");
    });
});


// ================= SMOOTH SCROLL =================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});


// ================= NAVBAR ACTIVE LINK =================
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function() {
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});


// ================= BUTTON RIPPLE EFFECT =================
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", function(e) {

        let x = e.clientX - this.offsetLeft;
        let y = e.clientY - this.offsetTop;

        let ripple = document.createElement("span");
        ripple.style.left = x + "px";
        ripple.style.top = y + "px";
        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});


// ================= SCROLL PROGRESS BAR =================
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let scrolled = (winScroll / height) * 100;

    const progress = document.getElementById("progressBar");
    if (progress) progress.style.width = scrolled + "%";
};
// SEARCH FUNCTION
function searchCards(){
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();

        if(text.includes(input)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
