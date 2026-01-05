document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    
    // Simulate loading (Pro dev always show feedback)
    const btn = document.getElementById('btn-login-submit');
    btn.innerText = "Authenticating...";
    
    setTimeout(() => {
        alert("Welcome back, " + email + "!");
        window.location.href = "dashboard.html"; 
    }, 1500);
});