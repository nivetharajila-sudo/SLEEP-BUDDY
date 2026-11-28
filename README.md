<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SleepBuddy</title>
    <style>
        body {
    font-family: Arial, sans-serif;
background-color: #f5f1fa;
    margin: 0;
    color: #333;
}

nav {
   background-color: #211747;
    color: white;
    padding: 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 10px;
}




header {
    background: linear-gradient(135deg, #211747, #5145a5);
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 50px;
    margin: 20px;
    border-radius: 25px;
    gap: 30px;
}

.home-text {
    flex: 1;
    text-align: left;
}

header h1 {
    color: white;
    font-size: 40px;
}

header h2 {
    color: #d8c8ff;
}

header p {
    font-size: 17px;
    line-height: 1.8;
    margin-bottom: 30px;
}

.sleep-image {
    width: 40%;
    height: auto;
    border-radius: 25px;
}

.start-button {
    display: inline-block;
    background-color: #c4b5fd;
    color: #211747;
    padding: 15px 30px;
    text-decoration: none;
    border-radius: 25px;
    font-weight: bold;
}

main {
    max-width: 800px;
    margin: auto;
    padding: 20px;
}

section {
    background-color: white;
    padding: 25px;
    margin: 25px 0;
    border-radius: 12px;
    box-shadow: 0 3px 10px #ddd;
}

section h2 {
    color: #654b91;
}

label {
    display: block;
    margin-top: 15px;
    margin-bottom: 8px;
}

input {
    width: 95%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 7px;
    font-size: 15px;
}

button {
    background-color: #654b91;
    color: white;
    border: none;
    padding: 12px 20px;
    margin-top: 15px;
    border-radius: 7px;
    cursor: pointer;
}

button:hover {
    background-color: #49346e;
}


.result {
    color: #654b91;
    font-weight: bold;
    margin-top: 15px;
}

.sleep-record {
    background-color: #f1ebf8;
    padding: 12px;
    margin: 10px 0;
    border-radius: 8px;
}

.sleep-record button {
    margin-right: 8px;
}



.chart-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 15px 0;
}

.chart-day {
    width: 85px;
}

.chart-track {
    flex: 1;
    background-color: #e5e0ec;
    height: 18px;
    border-radius: 10px;
    overflow: hidden;
}

.chart-bar {
    background-color: #8062ad;
    height: 18px;
    border-radius: 10px;
}

.chart-hours {
    width: 40px;
}


footer {
    background-color: #654b91;
    color: white;
    text-align: center;
    padding: 18px;
}



@media (max-width: 600px) {

    nav {
        flex-direction: column;
    }

    nav a {
        display: inline-block;
        margin: 5px;
    }

    header h1 {
        font-size: 28px;
    }

    .chart-day {
        width: 70px;
    }

    section {
        padding: 18px;
    }
}


.features {
    text-align: center;
    padding: 25px;
}

.features h2 {
    color: #211747;
    font-size: 30px;
}

.feature-cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    max-width: 1000px;
    margin: auto;
}

.feature {
    padding: 25px;
    border-radius: 20px;
    text-decoration: none;
    color: #211747;
    box-shadow: 0 4px 10px #ddd;
    transition: 0.3s;
}

.feature img {
    width: 60px;
    height: 60px;
    border-radius: 15px;
    object-fit: cover;
}

.feature span {
    font-size: 65px;
}

.moon-card {
    background-color: #e5d9fa;
}

.alarm-card {
    background-color: #dbeaff;
}

.tracker-card {
    background-color: #f9dced;
}

.quality-card {
    background-color: #fff0cf;
}

.feature:hover {
    transform: translateY(-5px);
}

@media (max-width: 600px) {
    .feature-cards {
        grid-template-columns: 1fr;
    }
}



.logo {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo img {
    width: 50px;
    height: 50px;
    border-radius: 12px;
}
.logo h2 {
    margin: 0;
    color: white;
}
select {
    width: 95%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 7px;
    font-size: 15px;
    background-color: white;
}
    </style>
</head>

<body>

    
    <nav>
        <div class="logo">
   <img src="images/logo.png" alt="SleepBuddy Logo">
    <h2>SleepBuddy</h2>
</div>

        <div>
            <a href="#home">Home</a>
            <a href="#calculator">Calculator</a>
            <a href="#planner">Planner</a>
            <a href="#tracker">Tracker</a>
        <a href="#quality">Sleep Quality</a>
        </div>
    </nav>

    
     <header id="home">

    <div class="home-text">

        <h1>Better Sleep, Brighter Days 🌙</h1>

        <h2>Welcome to SleepBuddy</h2>

        <p>
            Plan your sleep, track your sleeping hours
            and build a healthy sleep routine.
        </p>

        <a href="#dashboard" class="start-button">
     Get Started
</a>

    </div>

    <img src="images/sleeping-girl.png"
         alt="Sleeping girl"
         class="sleep-image">

 </header>


 <div class="features">

    <h2>Explore SleepBuddy</h2>

    <div class="feature-cards" id="dashboard">

        <a href="#calculator" class="feature moon-card">
            <img src="images/moon.png" alt="moon">
            <h3>Sleep Calculator</h3>
            <p>Calculate your sleeping hours</p>
        </a>

        <a href="#planner" class="feature alarm-card">
            <img src="images/alarm-clock.png" alt="Alarm">
            <h3>Bedtime Planner</h3>
            <p>Plan your ideal bedtime</p>
        </a>

        <a href="#tracker" class="feature tracker-card">
              <span>📊</span>
            <h3>Weekly Tracker</h3>
            <p>Track your sleep progress</p>
        </a>
        <a href="#quality" class="feature quality-card">
    <span>😴</span>
    <h3>Sleep Quality Tracker</h3>
    <p>Track how well you sleep</p>
</a>
    </div>

</div>

    <main>

     
        <section id="calculator">

            <h2>🛏️ Sleep Duration Calculator</h2>

               <p>Calculate how many hours you slept.</p>

            <label>Sleep Time:</label>
            <input type="time" id="sleepTime">

            <label>Wake-up Time:</label>
            <input type="time" id="wakeTime">

            <button onclick="calculateSleep()">
                Calculate Sleep
            </button>

            <p id="sleepResult" class="result"></p>

        </section>

    
        <section id="planner">

            <h2>⏰ Bedtime Planner</h2>

            <p>Find your suggested bedtime.</p>

            <label>Wake-up Time:</label>
            <input type="time" id="wakeTimePlan">

            <label>Hours of Sleep:</label>
              <input type="number" id="sleepHours"
                   min="1" max="24" value="8">

            <button onclick="planBedtime()">
                Plan Bedtime
            </button>

            <p id="bedtimeResult" class="result"></p>

        </section>

        <section id="tracker">

            <h2>📊 Weekly Sleep Tracker</h2>

            <p>Save and manage your daily sleep records.</p>

              <label>Select Date:</label>
            <input type="date" id="sleepDate">

            <label>Hours Slept:</label>
              <input type="number" id="hoursSlept"
                   min="0.5" max="24" step="0.5">

               <button onclick="saveSleep()">
                Add Record
            </button>

            <p id="saveResult" class="result"></p>

            <h3>Your Sleep Records</h3>

            <div id="sleepRecords"></div>

            <h3>Your Weekly Sleep (Hours)</h3>

            <label>Choose a Week:</label>
            <input type="date" id="weekDate"
                   onchange="showChart()">

            <div id="sleepChart"></div>

            <p id="averageSleep" class="result"></p>

        </section>
        <section id="quality">

    <h2>😴 Sleep Quality Tracker</h2>

    <p>How did you sleep last night?</p>

    <label>Select Date:</label>
    <input type="date" id="qualityDate">

    <label>Sleep Quality:</label>
    <select id="sleepQuality">
        <option value="Good">😊 Good</option>
        <option value="Average">😐 Average</option>
        <option value="Poor">😫 Poor</option>
    </select>

    <button onclick="saveQuality()">
        Save Sleep Quality
    </button>

    <p id="qualityResult" class="result"></p>

    <h3>Your Sleep Quality Records</h3>

    <div id="qualityRecords"></div>

</section>

    </main>

   
    <footer>
        <p>🌙 SleepBuddy | Sleep Better, Study Better</p>
    </footer>

    <script >
        function timeToMinutes(time) {
    let parts = time.split(":");
    return Number(parts[0]) * 60 + Number(parts[1]);
}

function calculateSleep() {
    let sleep = document.getElementById("sleepTime").value;
    let wake = document.getElementById("wakeTime").value;

    if (sleep === "" || wake === "") {
        alert("Please select both times.");
        return;
    }

    let difference = timeToMinutes(wake) - timeToMinutes(sleep);

    if (difference < 0) {
        difference += 1440;
    }

    let hours = Math.floor(difference / 60);
    let minutes = difference % 60;

    document.getElementById("sleepResult").innerText =
        "You slept for " + hours + " hours and " +
        minutes + " minutes.";
}




function planBedtime() {
    let wake = document.getElementById("wakeTimePlan").value;
    let hours = Number(document.getElementById("sleepHours").value);

    if (wake === "" || hours <= 0 || hours > 24) {
        alert("Please enter valid details.");
        return;
    }

    let bedtime = timeToMinutes(wake) - Math.round(hours * 60);

    bedtime = (bedtime + 1440) % 1440;

    let h = Math.floor(bedtime / 60);
    let m = bedtime % 60;

    document.getElementById("bedtimeResult").innerText =
        "Your bedtime should be " +
        String(h).padStart(2, "0") + ":" +
        String(m).padStart(2, "0");
}




let sleepData = JSON.parse(
    localStorage.getItem("sleepDataByDate") || "{}"
);



function formatDate(date) {
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}




function updateRecords() {
    localStorage.setItem(
        "sleepDataByDate", JSON.stringify(sleepData)
    );

    displayRecords();
    showChart();
}




function saveSleep() {
    let date = document.getElementById("sleepDate").value;
    let input = document.getElementById("hoursSlept").value;
    let hours = Number(input);

    if (date === "" || input === "" ||
        hours < 0 || hours > 24) {
        alert("Please enter valid details.");
        return;
    }

    if (date > formatDate(new Date())) {
        alert("Future dates are not allowed.");
        return;
    }

    if (sleepData[date] !== undefined) {
        alert("This date already has a record. Please edit it.");
        return;
    }

    sleepData[date] = hours;

    document.getElementById("weekDate").value = date;
    document.getElementById("hoursSlept").value = "";

    document.getElementById("saveResult").innerText =
        "Record saved successfully!";

    updateRecords();
}




function displayRecords() {
    let container = document.getElementById("sleepRecords");

    container.innerHTML = "";

    let dates = Object.keys(sleepData).sort().reverse();

    if (dates.length === 0) {
        container.innerText = "No sleep records yet.";
        return;
    }

    for (let date of dates) {

        let record = document.createElement("div");
        record.className = "sleep-record";

        let details = document.createElement("p");
        details.innerText = date + " - " + sleepData[date] + " hours";

        let edit = document.createElement("button");
        edit.innerText = "Edit";

        edit.onclick = function() {
            editSleep(date);
        };

        let remove = document.createElement("button");
        remove.innerText = "Delete";

        remove.onclick = function() {
            deleteSleep(date);
        };

        record.appendChild(details);
        record.appendChild(edit);
        record.appendChild(remove);

        container.appendChild(record);
    }
}




function editSleep(date) {
    let input = prompt("Enter correct sleeping hours:", sleepData[date]);

    if (input === null) {
        return;
    }

    let hours = Number(input);

    if (input.trim() === "" || isNaN(hours) ||
        hours < 0 || hours > 24) {
        alert("Please enter hours between 0 and 24.");
        return;
    }

    sleepData[date] = hours;

    document.getElementById("saveResult").innerText =
        "Record updated successfully!";

    updateRecords();
}




function deleteSleep(date) {
    if (confirm("Do you want to delete this record?")) {

        delete sleepData[date];

        document.getElementById("saveResult").innerText =
            "Record deleted successfully!";

        updateRecords();
    }
}




function showChart() {
    let selected = document.getElementById("weekDate").value;

    if (selected === "") {
        return;
    }

    let date = new Date(selected + "T00:00:00");


    let day = (date.getDay() + 6) % 7;
    date.setDate(date.getDate() - day);

    let days = [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ];

    let chart = document.getElementById("sleepChart");
    chart.innerHTML = "";

    let total = 0;
    let count = 0;

    for (let i = 0; i < 7; i++) {

        let key = formatDate(date);
        let hours = sleepData[key] || 0;
        let value = "-";

        if (sleepData[key] !== undefined) {
            total += hours;
            count++;
            value = hours + "h";
        }

        chart.innerHTML += `
            <div class="chart-row">
                <span class="chart-day">${days[i]}</span>

                <div class="chart-track">
                    <div class="chart-bar"
                         style="width: ${hours / 24 * 100}%">
                    </div>
                </div>

                <span class="chart-hours">${value}</span>
            </div>
        `;

        date.setDate(date.getDate() + 1);
    }

    let average = document.getElementById("averageSleep");

    if (count > 0) {
        average.innerText =
            "Average Sleep: " + (total / count).toFixed(1) +
            " hours (" + count + " recorded days)";
    } else {
        average.innerText = "No sleep records for this week.";
    }
}




 let today = formatDate(new Date());

document.getElementById("sleepDate").value = today;
document.getElementById("sleepDate").max = today;
document.getElementById("weekDate").value = today;

 displayRecords();
showChart();


class SleepQuality {
    constructor(date, quality) {
        this.date = date;
        this.quality = quality;
    }

    getDetails() {
        return this.date + " - " + this.quality;
    }
}

function saveQuality() {
    let date = document.getElementById("qualityDate").value;
    let quality = document.getElementById("sleepQuality").value;

    if (date === "") {
        alert("Please select a date.");
        return;
    }

    let record = new SleepQuality(date, quality);

    document.getElementById("qualityRecords").innerText +=
        record.getDetails() + "\n";

    document.getElementById("qualityResult").innerText =
        "Sleep quality saved!";
}
    </script>

</body>



</html>
