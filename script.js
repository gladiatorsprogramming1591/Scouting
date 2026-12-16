
const expandableCards = document.querySelectorAll(".expandable-card");

expandableCards.forEach(card => {

    card.addEventListener("click", function (event) {

        // Ignore clicks on links
        if (event.target.closest("a")) {
            return;
        }

        // Toggle only the clicked card
        card.classList.toggle("expanded");

    });

});
