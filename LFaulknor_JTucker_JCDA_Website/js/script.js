document.addEventListener("DOMContentLoaded", function () {


    // Contact Form Validation
    let contactForm = document.getElementById("contactForm");


    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;
            let subject = document.getElementById("subject").value;
            let message = document.getElementById("message").value;
            

            // Check if any field is empty
            if (name == "" || email == "" || phone == "" || subject == "" || message == "") {

                alert("Please fill out all fields before submitting.");
                event.preventDefault();

            }


            // Check if email format is correct
            else if (!email.includes("@") || !email.includes(".")) {

                alert("Please enter a valid email address.");
                event.preventDefault();


            }


            // Check phone number format
            else if (phone.length < 10) {

                alert("Please enter a valid phone number.");
                event.preventDefault();

            }


            // Successful submission
            else {
                
                alert("Your message has been sent successfully!");

            }

        });

    }



    // Mobile Navigation Menu Toggle

    let navbar = document.querySelector(".navbar");


    if (navbar) {

        let menuButton = document.createElement("button");
        menuButton.innerHTML = "☰";
        menuButton.id = "menuButton";


        // Add menu button after logo
        navbar.insertBefore(menuButton, navbar.children[1]);


        let navItems = navbar.querySelectorAll("button:not(#menuButton), .cta-button");


        menuButton.addEventListener("click", function () {

            navItems.forEach(function(item) {

                item.classList.toggle("active");

            });

        });

    }


});