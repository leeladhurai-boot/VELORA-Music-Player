
document.addEventListener("DOMContentLoaded", () => {

    // Smooth navigation
    document.querySelectorAll('nav a, .explore-btn, .bar-button').forEach(link => {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Playlist card hover animation
    const playlistCards = document.querySelectorAll(".playlist-card");

    playlistCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-5px)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0)";
        });
    });

    // Featured player animation
    const featuredPlayer = document.querySelector(".featured-player");

    if (featuredPlayer) {
        featuredPlayer.addEventListener("mouseenter", () => {
            featuredPlayer.style.borderColor = "#B76E79";
        });

        featuredPlayer.addEventListener("mouseleave", () => {
            featuredPlayer.style.borderColor = "#59273D";
        });
    }

    console.log("VELORA is ready!");

});
