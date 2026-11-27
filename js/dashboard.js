


function displayDashboard() {

    const dashboard = document.getElementById("dashboardStats");

    if (!dashboard) return;


    

    const registrations = getRegistrations();


    

    const totalEvents = events.length;


    

    const totalRegistrations = registrations.filter(function(item) {

        return item.status === "Confirmed";

    }).length;


    

    const technicalEvents = events.filter(function(item) {

        return item.category === "Technical Workshop" ||
               item.category === "Coding Competition";

    }).length;


    

    const culturalEvents = events.filter(function(item) {

        return item.category === "Cultural Event";

    }).length;


    

    const cancelledRegistrations = registrations.filter(function(item) {

        return item.status === "Cancelled";

    }).length;


   

    const statistics = [

        {
            name: "Total Events",
            value: totalEvents
        },

        {
            name: "Registrations",
            value: totalRegistrations
        },

        {
            name: "Technical Events",
            value: technicalEvents
        },

        {
            name: "Cultural Events",
            value: culturalEvents
        },

        {
            name: "Cancelled Registrations",
            value: cancelledRegistrations
        }

    ];


    

    dashboard.innerHTML = "";

    for (let i = 0; i < statistics.length; i++) {

        dashboard.innerHTML += `

            <div class="stat-card">

                <strong>${statistics[i].value}</strong>

                <span>${statistics[i].name}</span>

            </div>

        `;

    }

}
