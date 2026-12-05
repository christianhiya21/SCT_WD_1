
// Navigation Bar Scroll Effect

window.onscroll = function() {

    var navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    }
    else {
        navbar.classList.remove("scrolled");
    }

};

// Smooth Navigation

var links = document.querySelectorAll(".navbar a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation clicked: " + link.innerText);

    });

});
