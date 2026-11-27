
// DISPLAY VALIDATION ERROR

function showError(id, message) {

    document.getElementById(id).textContent = message;

}


// CLEAR ALL ERRORS

function clearErrors() {

    const errors = document.querySelectorAll(".error");

    errors.forEach(function(error) {

        error.textContent = "";

    });

}


// REGISTRATION FORM SUBMISSION

function submitRegistration(event) {

    event.preventDefault();

    clearErrors();

    // GET FORM VALUES

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const department = document.getElementById("department").value;

    const year = document.getElementById("year").value;

    const selectedEvent = document.getElementById("selectedEvent").value;

    const interests = document.querySelectorAll(
        'input[name="interest"]:checked'
    );

    const comments = document.getElementById("comments").value;

    let valid = true;


    // NAME VALIDATION

    if (name.length < 3) {

        showError("nameError", "Name must contain at least 3 characters.");

        valid = false;

    }


    // EMAIL VALIDATION

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showError("emailError", "Enter a valid email address.");

        valid = false;

    }


    // MOBILE VALIDATION

    if (!/^[0-9]{10}$/.test(mobile)) {

        showError("mobileError", "Enter exactly 10 digits.");

        valid = false;

    }


    // GENDER VALIDATION

    if (!gender) {

        showError("genderError", "Please select your gender.");

        valid = false;

    }


    // DEPARTMENT VALIDATION

    if (department === "") {

        showError("departmentError", "Select your department.");

        valid = false;

    }


    // YEAR VALIDATION

    if (year === "") {

        showError("yearError", "Select your year of study.");

        valid = false;

    }


    // EVENT VALIDATION

    if (selectedEvent === "") {

        showError("eventError", "Please select an event.");

        valid = false;

    }


    // INTEREST VALIDATION

    if (interests.length === 0) {

        showError("interestError", "Select at least one interest.");

        valid = false;

    }


    // STOP IF FORM IS INVALID

    if (valid === false) {

        return false;

    }


    // FIND SELECTED EVENT

    const eventObject = events.find(function(item) {

        return item.id === Number(selectedEvent);

    });


    // GENERATE REGISTRATION ID

    const registrationID = "EVT" + Date.now().toString().slice(-7);


    // CREATE REGISTRATION OBJECT

    const newRegistration = {

        registrationId: registrationID,

        name: name,

        email: email,

        mobile: mobile,

        gender: gender.value,

        department: department,

        year: year,

        eventId: Number(selectedEvent),

        eventName: eventObject.name,

        registrationDate: new Date().toLocaleDateString("en-IN"),

        status: "Confirmed",

        interests: Array.from(interests).map(function(item) {

            return item.value;

        }),

        comments: comments

    };


    // GET EXISTING REGISTRATIONS

    const registrations = getRegistrations();


    // ADD NEW REGISTRATION

    registrations.push(newRegistration);


    // SAVE REGISTRATIONS

    saveRegistrations(registrations);


    // SUCCESS MESSAGE

    document.getElementById("successMessage").textContent =
        "Registration successful! Your ID is " + registrationID;


    // CLEAR FORM

    document.getElementById("registrationForm").reset();


    // UPDATE TABLE

    displayRegistrations();

    return false;

}


// DISPLAY REGISTRATION TABLE

function displayRegistrations() {

    const table = document.getElementById("registrationTable");

    if (!table) return;

    const registrations = getRegistrations();

    table.innerHTML = "";

    if (registrations.length === 0) {

        document.getElementById("emptyRegistrations").textContent =
            "No registrations available.";

        return;

    }

    document.getElementById("emptyRegistrations").textContent = "";


    // DISPLAY EACH REGISTRATION

    for (let i = 0; i < registrations.length; i++) {

        const registration = registrations[i];

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${registration.registrationId}</td>

            <td>${registration.name}</td>

            <td>${registration.email}</td>

            <td>${registration.eventName}</td>

            <td>${registration.registrationDate}</td>

            <td>
                <span class="${registration.status === "Cancelled" ? "cancelled" : "status"}">
                    ${registration.status}
                </span>
            </td>

            <td>

                <button class="table-button"
                    onclick="showRegistrationDetails(${i})">
                    View
                </button>

                ${
                    registration.status === "Confirmed"
                    ? `<button class="table-button"
                        onclick="cancelRegistration(${i})">
                        Cancel
                    </button>`
                    : ""
                }

            </td>

        `;

        table.appendChild(row);

    }

}


// VIEW REGISTRATION DETAILS

function showRegistrationDetails(index) {

    const registrations = getRegistrations();

    const registration = registrations[index];

    alert(

        "Registration ID: " + registration.registrationId +

        "\nName: " + registration.name +

        "\nEmail: " + registration.email +

        "\nMobile: " + registration.mobile +

        "\nGender: " + registration.gender +

        "\nDepartment: " + registration.department +

        "\nYear: " + registration.year +

        "\nEvent: " + registration.eventName +

        "\nInterests: " + registration.interests.join(", ") +

        "\nStatus: " + registration.status

    );

}


// CANCEL REGISTRATION

function cancelRegistration(index) {

    const answer = confirm(
        "Are you sure you want to cancel this registration?"
    );

    if (answer === true) {

        const registrations = getRegistrations();

        registrations[index].status = "Cancelled";

        saveRegistrations(registrations);

        displayRegistrations();

    }

}
