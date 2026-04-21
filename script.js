// Load existing data
let data = JSON.parse(localStorage.getItem("fitnessData")) || [];

// Add Data
function addData() {
    const date = document.getElementById("date").value;
    const steps = document.getElementById("steps").value;
    const calories = document.getElementById("calories").value;
    const workout = document.getElementById("workout").value;
    const duration = document.getElementById("duration").value;

    if (!date || !steps || !calories) {
        showToast("Please fill required fields ⚠️");
        return;
    }

    data.push({
        date,
        steps: Number(steps),
        calories: Number(calories),
        workout,
        duration: Number(duration) || 0
    });

    localStorage.setItem("fitnessData", JSON.stringify(data));

    clearForm();
    displayData();
    updateChart();
    showToast("Entry Added ✅");
}

// Clear Form
function clearForm() {
    document.getElementById("date").value = "";
    document.getElementById("steps").value = "";
    document.getElementById("calories").value = "";
    document.getElementById("workout").value = "";
    document.getElementById("duration").value = "";
}

// Display Table
function displayData() {
    const table = document.getElementById("dataTable");
    table.innerHTML = "";

    data.forEach((item, index) => {
        table.innerHTML += `
            <tr>
                <td>${formatDate(item.date)}</td>
                <td>${item.steps}</td>
                <td>${item.calories}</td>
                <td>${item.workout || "-"}</td>
                <td>${item.duration} min</td>
                <td>
                    <button class="delete-btn" onclick="deleteData(${index})">✖</button>
                </td>
            </tr>
        `;
    });
}

// Delete Data
function deleteData(index) {
    if (confirm("Delete this entry?")) {
        data.splice(index, 1);
        localStorage.setItem("fitnessData", JSON.stringify(data));
        displayData();
        updateChart();
        showToast("Deleted 🗑️");
    }
}

// Format Date
function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Chart Setup
let chart;

function updateChart() {
    const labels = data.map(item => formatDate(item.date));
    const stepsData = data.map(item => item.steps);
    const caloriesData = data.map(item => item.calories);

    const ctx = document.getElementById("myChart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Steps",
                    data: stepsData,
                    borderWidth: 3,
                    tension: 0.4
                },
                {
                    label: "Calories",
                    data: caloriesData,
                    borderWidth: 3,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: "white"
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: "white" }
                },
                y: {
                    ticks: { color: "white" }
                }
            }
        }
    });
}

// Toast Notification
function showToast(message) {
    let toast = document.createElement("div");
    toast.innerText = message;
    toast.className = "toast";
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// Initial Load
displayData();
updateChart();