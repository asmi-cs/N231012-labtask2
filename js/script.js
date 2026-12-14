
// DWELLORA JavaScript

// DWELLORA JavaScript

// Search button
function searchHomes() {
    var location = document.getElementById("location").value;

    if (location == "") {
        alert("Please enter a location!");
    } else {
        alert("Searching homes in " + location);
    }
}

// View More button
function viewMore(propertyName) {
    alert("You selected: " + propertyName);
}

// Login button
function login() {
    alert("Login feature coming soon!");
}

// Register button
function register() {
    alert("Registration feature coming soon!");
}

