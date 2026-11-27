
// EVENT DATA

const events = [

    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab 1",
        fee: 100,
        image: "images/workshop.jpg",
        description: "Learn HTML, CSS and JavaScript."
    },

    {
        id: 2,
        name: "Artificial Intelligence Seminar",
        category: "Seminar",
        date: "2026-12-14",
        venue: "Main Auditorium",
        fee: 0,
        image: "images/seminar.jpg",
        description: "Explore the latest developments in AI."
    },

    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "2026-12-18",
        venue: "Innovation Centre",
        fee: 50,
        image: "images/competition.jpg",
        description: "Test your programming and problem-solving skills."
    },

    {
        id: 4,
        name: "College Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-21",
        venue: "College Stage",
        fee: 0,
        image: "images/cultural.jpg",
        description: "Enjoy music, dance and cultural programmes."
    },

    {
        id: 5,
        name: "Career Development Programme",
        category: "Career Development",
        date: "2027-01-08",
        venue: "Seminar Hall",
        fee: 150,
        image: "images/career.jpg",
        description: "Improve interview and communication skills."
    },

    {
        id: 6,
        name: "Robotics Workshop",
        category: "Technical Workshop",
        date: "2027-01-15",
        venue: "Electronics Lab",
        fee: 100,
        image: "images/workshop.jpg",
        description: "Learn the basics of robotics."
    }

];


// GET REGISTRATION DATA

function getRegistrations() {

    return JSON.parse(
        localStorage.getItem("eventRegistrations")
    ) || [];

}


// SAVE REGISTRATION DATA

function saveRegistrations(registrations) {

    localStorage.setItem(
        "eventRegistrations",
        JSON.stringify(registrations)
    );

}


// FORMAT EVENT DATE

function formatDate(date) {

    return new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN");

}


// CREATE EVENT CARD

function createEventCard(event) {

    return `
        <div class="event-card">

            <img src="${event.image}" alt="${event.name}">

            <div class="event-card-content">

                <span class="category">
                    ${event.category}
                </span>

                <h3>${event.name}</h3>

                <p>Date: ${formatDate(event.date)}</p>

                <p>Venue: ${event.venue}</p>

                <p>${event.description}</p>

                <p>
                    Fee: ${event.fee === 0 ? "Free" : "₹" + event.fee}
                </p>

                <div class="card-actions">

                    <button class="small-button"
                        onclick="viewDetails(${event.id})">
                        View Details
                    </button>

                    <button class="small-button primary"
                        onclick="goToRegister(${event.id})">
                        Register Now
                    </button>

                </div>

            </div>
        </div>
    `;

}


// DISPLAY HOME PAGE EVENTS

function displayHomeEvents() {

    const list = document.getElementById("homeEventList");

    if (!list) return;

    list.innerHTML = "";

    for (let i = 0; i < 3; i++) {

        list.innerHTML += createEventCard(events[i]);

    }

}


// DISPLAY ALL EVENTS

function displayEvents() {

    const list = document.getElementById("eventList");

    if (!list) return;

    list.innerHTML = "";

    for (let i = 0; i < events.length; i++) {

        list.innerHTML += createEventCard(events[i]);

    }

    document.getElementById("eventCount").textContent =
        events.length + " events available";

}


// SEARCH AND CATEGORY FILTER

function filterEvents() {

    const search = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const category = document
        .getElementById("categoryFilter")
        .value;

    const list = document.getElementById("eventList");

    list.innerHTML = "";

    let count = 0;

    for (let i = 0; i < events.length; i++) {

        const nameMatch = events[i].name
            .toLowerCase()
            .includes(search);

        const categoryMatch =
            category === "All" ||
            events[i].category === category;

        if (nameMatch && categoryMatch) {

            list.innerHTML += createEventCard(events[i]);

            count++;

        }

    }

    document.getElementById("eventCount").textContent =
        count + " matching events";

    if (count === 0) {

        list.innerHTML =
            "<p>No matching events found!</p>";

    }

}


// VIEW EVENT DETAILS

function viewDetails(id) {

    const event = events.find(function(item) {

        return item.id === id;

    });

    if (!event) return;

    document.getElementById("detailsContent").innerHTML = `

        <h2>${event.name}</h2>

        <img src="${event.image}" alt="${event.name}">

        <p><b>Category:</b> ${event.category}</p>

        <p><b>Date:</b> ${formatDate(event.date)}</p>

        <p><b>Venue:</b> ${event.venue}</p>

        <p><b>Fee:</b> ${event.fee === 0 ? "Free" : "₹" + event.fee}</p>

        <p><b>Description:</b> ${event.description}</p>

        <br>

        <button class="btn"
            onclick="goToRegister(${event.id})">
            Register Now
        </button>

    `;

    document.getElementById("detailsModal").style.display = "block";

}


// CLOSE DETAILS

function closeDetails() {

    document.getElementById("detailsModal").style.display = "none";

}


// GO TO REGISTRATION PAGE

function goToRegister(id) {

    localStorage.setItem("selectedEventId", id);

    window.location.href = "registrations.html";

}


// FILL EVENT DROPDOWN

function fillEventDropdown() {

    const dropdown = document.getElementById("selectedEvent");

    if (!dropdown) return;

    for (let i = 0; i < events.length; i++) {

        const option = document.createElement("option");

        option.value = events[i].id;

        option.textContent = events[i].name;

        dropdown.appendChild(option);

    }

    const selectedId = localStorage.getItem("selectedEventId");

    if (selectedId) {

        dropdown.value = selectedId;

        localStorage.removeItem("selectedEventId");

    }

}
