document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // stops page from refreshing

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.innerHTML = "Please fill all the fields.";
        formMessage.style.color = "red";
    } else {
        formMessage.innerHTML = "Message sent successfully!";
        formMessage.style.color = "green";

        document.getElementById("contactForm").reset();
    }
});
