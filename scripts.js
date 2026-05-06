let chart;

// Load all expenses with filters
async function loadExpenses() {
    const res = await fetch("http://127.0.0.1:3000/expenses");
    const data = await res.json();

    const container = document.getElementById("expenses");
    container.innerHTML = "";

    // Get filter values
    const selectedCategory =
        document.getElementById("categoryFilter").value;

    const searchText =
        document.getElementById("searchInput").value.toLowerCase();

    // Apply filters
    const filteredData = data.filter(exp => {

        const matchCategory =
            selectedCategory === "All" ||
            exp.category === selectedCategory;

        const matchSearch =
            exp.note.toLowerCase().includes(searchText);

        return matchCategory && matchSearch;
    });

    // Render filtered expenses
    filteredData.forEach(exp => {
        container.innerHTML += `
            <div class="card">

            <div class="expense-top">
                <b>₹${exp.amount}</b>
                <span class="category">${exp.category}</span>
            </div>

            <div class="note">
                ${exp.note}
            </div>

            <div class="time">
                ${formatDate(exp.time)}
            </div>

            <div class="actions">
                <button class="edit-btn"
                onclick='editExpense(
                    "${exp._id}",
                    "${exp.amount}",
                    "${exp.note}",
                    "${exp.category}"
                )'>
                Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteExpense('${exp._id}')">
                    Delete
                </button>
            </div>
        </div>
        `;
    });
}

// Load summary + chart
async function loadSummary() {
    const res = await fetch("http://127.0.0.1:3000/summary");
    const data = await res.json();

    document.getElementById("total").innerText =
        "Total: ₹" + data.total;

    const catDiv = document.getElementById("categories");
    catDiv.innerHTML = "";

    const labels = [];
    const values = [];

    for (let key in data.categories) {
        catDiv.innerHTML += `
            <div class="card">
                ${key}: ₹${data.categories[key]}
            </div>
        `;

        labels.push(key);
        values.push(data.categories[key]);
    }

    const ctx = document.getElementById("expenseChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#4CAF50",
                    "#2196F3",
                    "#FF9800",
                    "#E91E63",
                    "#9C27B0"
                ]
            }]
        }
    });
}

// ADD EXPENSE
async function addExpense() {

    const amount = document.getElementById("amountInput").value;

    const note = document.getElementById("noteInput").value;

    const category = document.getElementById("categoryInput").value;

    await fetch("http://127.0.0.1:3000/add-expense", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            amount,
            note,
            category
        })
    });

    // Refresh UI
    loadExpenses();
    loadSummary();

    // Clear form
    document.getElementById("amountInput").value = "";
    document.getElementById("noteInput").value = "";
}

// Auto refresh
function startAutoRefresh() {
    loadExpenses();
    loadSummary();

    setInterval(() => {
        loadExpenses();
        loadSummary();
    }, 5000);
}

// Filter events
document.getElementById("categoryFilter")
    .addEventListener("change", loadExpenses);

document.getElementById("searchInput")
    .addEventListener("input", loadExpenses);
    
//format dates
function formatDate(dateString) {
    const date = new Date(dateString);

    return date.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}

// DELETE EXPENSE
async function deleteExpense(id) {

    await fetch(`http://127.0.0.1:3000/expense/${id}`, {
        method: "DELETE"
    });

    loadExpenses();
    loadSummary();
}

// EDIT EXPENSE
async function editExpense(id, amount, note, category) {

    // Fill form
    document.getElementById("amountInput").value = amount;

    document.getElementById("noteInput").value = note;

    document.getElementById("categoryInput").value = category;

    // Change button text
    const addButton =
        document.querySelector(".add-form button");

    addButton.innerText = "Save Changes";

    // Remove old onclick
    addButton.onclick = null;

    // New update action
    addButton.onclick = async function () {

        const updatedAmount =
            document.getElementById("amountInput").value;

        const updatedNote =
            document.getElementById("noteInput").value;

        const updatedCategory =
            document.getElementById("categoryInput").value;

        await fetch(`http://127.0.0.1:3000/expense/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                amount: updatedAmount,
                note: updatedNote,
                category: updatedCategory
            })
        });

        // Reset button
        addButton.innerText = "Add";
        addButton.onclick = addExpense;

        // Clear form
        document.getElementById("amountInput").value = "";
        document.getElementById("noteInput").value = "";

        // Refresh UI
        loadExpenses();
        loadSummary();
    };
}

// Start app
startAutoRefresh();