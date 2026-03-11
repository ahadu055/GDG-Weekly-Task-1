const userForm = document.getElementById("userForm");

userForm.addEventListener("submit", function(e) {

    e.preventDefault(); 
    const userName = document.getElementById("nameInput").value;

    document.getElementById("message").textContent = "Welcome, " + userName + "!";
});