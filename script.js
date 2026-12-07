// Get HTML Elements

const form = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");

const errorMessage = document.getElementById("errorMessage");

const filterType = document.getElementById("filterType");


// Load Transactions from LocalStorage

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];


// Set Today's Date

dateInput.value = new Date().toLocaleDateString("en-CA");


// Add Transaction

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;


    // Form Validation

    if (
        !description ||
        !amountInput.value ||
        !type ||
        !category ||
        !date
    ) {

        errorMessage.textContent = "Please fill in all fields.";

        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {

        errorMessage.textContent = "Amount must be a positive number.";

        return;
    }


    // Create Transaction Object

    const transaction = {

        id: Date.now().toString() + Math.random().toString(16).slice(2),

        description,
        amount,
        type,
        category,
        date

    };


    // Add Transaction to Array

    transactions.push(transaction);


    // Save Data

    saveTransactions();


    // Update Display

    updateApp();


    // Reset Form

    form.reset();

    dateInput.value = new Date().toLocaleDateString("en-CA");

    errorMessage.textContent = "";

});


// Save Transactions in LocalStorage

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// Update Application

function updateApp() {

    updateSummary();

    displayTransactions();

}


// Calculate Summary

function updateSummary() {

    const income = transactions

        .filter(item => item.type === "income")

        .reduce((total, item) => total + item.amount, 0);


    const expense = transactions

        .filter(item => item.type === "expense")

        .reduce((total, item) => total + item.amount, 0);


    const currentBalance = income - expense;


    totalIncome.textContent = formatCurrency(income);

    totalExpense.textContent = formatCurrency(expense);

    balance.textContent = formatCurrency(currentBalance);

}


// Format Currency

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency: "INR"

    }).format(amount);

}


// Display Transactions

function displayTransactions() {

    transactionList.replaceChildren();


    // Apply Filter

    const filter = filterType.value;

    const filteredTransactions = transactions.filter(item => {

        return filter === "all" || item.type === filter;

    });


    // Empty State

    if (filteredTransactions.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent = transactions.length === 0
            ? "No transactions yet. Add your first transaction! 💰"
            : "No transactions found for this filter.";

        transactionList.appendChild(emptyMessage);

        return;

    }


    // Display Each Transaction

    filteredTransactions.forEach(item => {

        const transactionItem = document.createElement("div");

        transactionItem.className = "transaction-item";


        const info = document.createElement("div");

        info.className = "transaction-info";


        const title = document.createElement("h4");

        title.textContent = item.description;


        const details = document.createElement("p");

        details.textContent =
            ${item.category} | ${item.date};


        info.append(title, details);


        const right = document.createElement("div");

        right.className = "transaction-right";


        const amount = document.createElement("span");

        amount.className = item.type;

        const sign = item.type === "income" ? "+" : "-";

        amount.textContent = sign + formatCurrency(item.amount);


        // Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.setAttribute(
            "aria-label",
            Delete ${item.description}
        );

        deleteButton.addEventListener("click", function() {

            deleteTransaction(item.id);

        });


        right.append(amount, deleteButton);

        transactionItem.append(info, right);

        transactionList.appendChild(transactionItem);

    });

}


// Delete Transaction

function deleteTransaction(id) {

    transactions = transactions.filter(item => {

        return item.id !== id;

    });


    saveTransactions();

    updateApp();

}


// Filter Transactions

filterType.addEventListener("change", displayTransactions);


// Dark and Light Mode

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    localStorage.setItem("darkMode", isDark);

});


// Load Saved Theme

if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️ Light Mode";

}


// Export Transactions as CSV

const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", function() {

    if (transactions.length === 0) {

        alert("No transactions available to export.");

        return;

    }


    const headers = [
        "Description",
        "Amount",
        "Type",
        "Category",
        "Date"
    ];


    const rows = transactions.map(item => [

        item.description,
        item.amount,
        item.type,
        item.category,
        item.date

    ]);


    // Convert Data into CSV Format

    const csvContent = [

        headers,

        ...rows

    ].map(row =>

        row.map(value =>

            "${String(value).replace(/"/g, '""')}"

        ).join(",")

    ).join("\n");


    // Create Download File

    const blob = new Blob(

        ["\uFEFF" + csvContent],

        { type: "text/csv;charset=utf-8;" }

    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "expense_transactions.csv";

    link.click();

    URL.revokeObjectURL(url);

});


// Initial Application Display

updateApp();