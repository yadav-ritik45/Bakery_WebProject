// Select elements
const hamburger = document.getElementById("hamburger");
const navlist = document.getElementById("navlist");
const navlinks = document.querySelectorAll(".navlinks");

// Toggle menu
hamburger.addEventListener("click", () => {
    navlist.classList.toggle("navlist-active");
});


// Close menu when clicking a link (mobile)
navlinks.forEach(link => {
    link.addEventListener("click", () => {
        navlist.classList.remove("navlist-active");
    });
});


// Close menu when clicking outside
document.addEventListener("click", (e) => {

    if (!hamburger.contains(e.target) && !navlist.contains(e.target)) {
        navlist.classList.remove("navlist-active");
    }

});