document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("signupform");
    const message = document.getElementById("message");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); 

    
        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm_password").value;

        
        message.textContent = "";
        message.style.color = "red";

        
        if (!fullname || !email || !password || !confirmPassword) {
            message.textContent = "Please fill in all fields.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            message.textContent = "Invalid email format.";
            return;
        }

        if (password.length < 6) {
            message.textContent = "Password must be at least 6 characters.";
            return;
        }

      
        message.style.color = "green";
        message.textContent = "Registration successful!";
        form.reset(); 
    });
});
