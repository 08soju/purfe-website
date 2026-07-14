const greeting = document.getElementById("greeting");

if (greeting) {

    const hour = new Date().getHours();

    if (hour < 12) {

        greeting.textContent = "🌞 Good Morning! Welcome to Purfe!";

    }

    else if (hour < 18) {

        greeting.textContent = "☀️ Good Afternoon! Welcome to Purfe!";

    }

    else {

        greeting.textContent = "🌙 Good Evening! Welcome to Purfe!";

    }

}


const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please complete all fields before submitting.";
            formMessage.style.color = "red";

        }

        else {

            formMessage.textContent = "Thank you! Your message has been sent successfully.";
            formMessage.style.color = "green";

            contactForm.reset();

        }

    });

}