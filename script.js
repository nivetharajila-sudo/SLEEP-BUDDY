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
