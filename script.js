// Email Validation
function validateEmail(email) {

    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    return pattern.test(email);
}

// Password Validation
function validatePassword(password) {

    let pattern = /^(?=.*[0-9]).{6,}$/;

    return pattern.test(password);
}

// Login Function
function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let valid = true;

    // Email Check
    if (!validateEmail(email)) {
        document.getElementById("emailError").innerHTML =
            "Enter valid email";
        valid = false;
    }
    else {
        document.getElementById("emailError").innerHTML = "";
    }

    // Password Check
    if (!validatePassword(password)) {
        document.getElementById("passError").innerHTML =
            "Password must contain number and 6 characters";
        valid = false;
    }
    else {
        document.getElementById("passError").innerHTML = "";
    }

    if (!valid)
        return;

    // XML Verification
    fetch("users.xml")
        .then(response => response.text())
        .then(data => {

            let parser = new DOMParser();
            let xml = parser.parseFromString(data, "text/xml");

            let users = xml.getElementsByTagName("user");

            let found = false;

            for (let i = 0; i < users.length; i++) {

                let xmlEmail =
                    users[i].getElementsByTagName("email")[0].textContent;

                let xmlPass =
                    users[i].getElementsByTagName("password")[0].textContent;

                if (email === xmlEmail && password === xmlPass) {

                    found = true;

                    localStorage.setItem("loggedInUser", email);

                    document.getElementById("message").innerHTML =
                        "<p class='success'>Login Successful</p>";

                    break;
                }
            }

            if (!found) {
                document.getElementById("message").innerHTML =
                    "<p class='error'>Invalid Credentials</p>";
            }

        });
}

// Register Function
function register() {

    let email =
        document.getElementById("regEmail").value;

    let password =
        document.getElementById("regPassword").value;

    if (!validateEmail(email)) {

        document.getElementById("regEmailError").innerHTML =
            "Invalid Email";

        return;
    }

    document.getElementById("regEmailError").innerHTML = "";

    if (!validatePassword(password)) {

        document.getElementById("regPassError").innerHTML =
            "Weak Password";

        return;
    }

    document.getElementById("regPassError").innerHTML = "";

    document.getElementById("regMessage").innerHTML =
        "<p class='success'>Registration Successful</p>";
}

// Password Recovery
function recoverPassword() {

    let email =
        document.getElementById("forgotEmail").value;

    if (!validateEmail(email)) {

        document.getElementById("recoverMsg").innerHTML =
            "<p class='error'>Invalid Email</p>";

        return;
    }

    document.getElementById("recoverMsg").innerHTML =
        "<p class='success'>Recovery link sent to email</p>";
}

// Protected Content
window.onload = function () {

    let status = document.getElementById("status");

    if (status) {

        let user = localStorage.getItem("loggedInUser");

        if (user) {
            status.innerHTML =
                "Welcome " + user;
        }
        else {
            status.innerHTML =
                "Access Denied. Please Login.";
        }
    }
}

// Logout
function logout() {

    localStorage.removeItem("loggedInUser");

    location.reload();
}