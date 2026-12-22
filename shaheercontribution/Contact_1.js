
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get values entered by the visitor
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        // Create a message object
        const newMessage = {
            name: name,
            email: email,
            subject: subject,
            message: message,
            date: new Date().toLocaleString()
        };

        // Get previously saved messages
        let savedMessages = JSON.parse(
            localStorage.getItem("contactMessages")
        ) || [];

        // Add the new message
        savedMessages.push(newMessage);

        // Save messages in the browser
        localStorage.setItem(
            "contactMessages",
            JSON.stringify(savedMessages)
        );

        // Show success message
        formMessage.textContent =
            "Thank you! Your message has been submitted successfully.";

        // Reset the form
        contactForm.reset();

    });

});
