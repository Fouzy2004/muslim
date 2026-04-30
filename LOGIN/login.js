document.getElementById('loginForm').addEventListener('submit', function(event) {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (email === "" || password === "") {
        event.preventDefault(); // Stop the form submission
        alert("Please enter both your email and password.");
    } else {
        // Optional: Show a loading state on the button
        document.querySelector('.btn-submit').innerText = "Logging in...";
    }
});