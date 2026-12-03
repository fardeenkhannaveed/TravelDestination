const form = document.querySelector("form");
const username = document.getElementById("name");
const useremail = document.getElementById("email");
const useraddress = document.getElementById("address");
const usercontact = document.getElementById("contact");
const userdate = document.getElementById("date");
const userdestination = document.getElementById("destination");
const Submit = document.getElementById("submit");

const Namevalidation = document.getElementById("namevalidation");
const Addressvalidation = document.getElementById("addressvalidation");
const Emailvalidation = document.getElementById("emailvalidation");
const Datevalidation = document.getElementById("datevalidation");
const Destinationvalidation = document.getElementById("destinationvalidation");
const Contactvalidation = document.getElementById("contactvalidation");

Submit.onclick = function (event) {
    event.preventDefault();
    let isValid = true;

    // Name validation
    const Username = username.value.trim();
    if (Username.length === 0) {
        Namevalidation.innerHTML = "please enter a name";
        Namevalidation.style.color = "red";
        isValid = false;
    } else if (Username.length <= 3) {
        Namevalidation.innerHTML = "please enter a valid name";
        Namevalidation.style.color = "red";
        isValid = false;
    } else {
        Namevalidation.innerHTML = "";
    }

    // Email validation
    const Useremail = useremail.value.trim();
    if (Useremail.length === 0) {
        Emailvalidation.innerHTML = "please enter an email";
        Emailvalidation.style.color = "red";
        isValid = false;
    } else if (Useremail.length <= 10 || !Useremail.includes("@gmail.com")) {
        Emailvalidation.innerHTML = "please enter a valid email";
        Emailvalidation.style.color = "red";
        isValid = false;
    } else {
        Emailvalidation.innerHTML = "";
    }

    // Address validation
    const Useraddress = useraddress.value.trim();
    if (Useraddress.length === 0) {
        Addressvalidation.innerHTML = "please enter an address";
        Addressvalidation.style.color = "red";
        isValid = false;
    } else if (Useraddress.length <= 5) {
        Addressvalidation.innerHTML = "please enter a valid address";
        Addressvalidation.style.color = "red";
        isValid = false;
    } else {
        Addressvalidation.innerHTML = "";
    }

    // Contact validation
    const Usercontact = usercontact.value.trim();
    if (Usercontact.length === 0) {
        Contactvalidation.innerHTML = "please enter a contact number";
        Contactvalidation.style.color = "red";
        isValid = false;
    } else if (Usercontact.length < 10 || isNaN(Usercontact)) {
        Contactvalidation.innerHTML = "please enter a valid contact number";
        Contactvalidation.style.color = "red";
        isValid = false;
    } else {
        Contactvalidation.innerHTML = "";
    }

    // Date validation
    const Userdate = userdate.value;
    const today = new Date().toISOString().split("T")[0];
    if (Userdate === "") {
        Datevalidation.innerHTML = "please select a date";
        Datevalidation.style.color = "red";
        isValid = false;
    } else if (Userdate < today) {
        Datevalidation.innerHTML = "please select a valid date";
        Datevalidation.style.color = "red";
        isValid = false;
    } else {
        Datevalidation.innerHTML = "";
    }

    // Destination validation
    const Userdestination = userdestination.value.trim();
    if (Userdestination.length === 0) {
        Destinationvalidation.innerHTML = "please enter a destination";
        Destinationvalidation.style.color = "red";
        isValid = false;
    } else if (Userdestination.length <= 2) {
        Destinationvalidation.innerHTML = "please enter a valid destination";
        Destinationvalidation.style.color = "red";
        isValid = false;
    } else {
        Destinationvalidation.innerHTML = "";
    }

    // Submit only if every check passed
    if (isValid) {
    form.requestSubmit();
}
};
