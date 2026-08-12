const form = document.querySelector("form");
const formMessage = document.querySelector("#form-message");

const themeButton = document.querySelector("#theme-button");


/* Contact Form */

form.addEventListener("submit", function(event) {

    event.preventDefault();

    formMessage.textContent = "Message sent successfully!";

    setTimeout(function() {
        formMessage.textContent = "";
    }, 3000);

    form.reset();

});


/* Dark Mode */

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "Light Mode";

        localStorage.setItem("theme", "dark");

    } else {

        themeButton.textContent = "Dark Mode";

        localStorage.setItem("theme", "light");

    }

});


/* Remember Theme */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeButton.textContent = "Light Mode";

}
/* Typing Effect */

const title = document.querySelector("#typing-title");

const text = "PORTFOLIO";

let index = 0;

function typeText() {

    if (index < text.length) {

        title.textContent += text.charAt(index);

        index++;

        setTimeout(typeText, 150);

    }

}

typeText();