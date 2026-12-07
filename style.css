/* General Styling */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #f4f6fb;
    color: #333;
    transition: 0.3s;
}


/* Header */

header {
    background-color: #4b5bdc;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

header h1 {
    font-size: 27px;
}

.header-buttons {
    display: flex;
    gap: 10px;
}

.header-buttons button {
    padding: 10px 15px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
}

#themeToggle {
    background: white;
    color: #333;
}

#exportBtn {
    background: #16a085;
    color: white;
}


/* Main Container */

main {
    width: 85%;
    max-width: 1100px;
    margin: 30px auto;
}


/* Summary Cards */

.summary {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 30px;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.08);
    border-left: 5px solid;
}

.card h3 {
    font-size: 17px;
    margin-bottom: 15px;
    color: #666;
}

.card p {
    font-size: 25px;
    font-weight: bold;
}

.income-card {
    border-color: #27ae60;
}

.income-card p {
    color: #27ae60;
}

.expense-card {
    border-color: #e74c3c;
}

.expense-card p {
    color: #e74c3c;
}

.balance-card {
    border-color: #4b5bdc;
}

.balance-card p {
    color: #4b5bdc;
}


/* Form Section */

.form-section {
    background: white;
    padding: 30px;
    border-radius: 12px;
    margin-bottom: 30px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.08);
}

.form-section h2,
.transaction-section h2 {
    margin-bottom: 20px;
}

form {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    margin-bottom: 8px;
    font-weight: bold;
}

.form-group input,
.form-group select,
.transaction-heading select {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 15px;
    background: white;
    color: #333;
}

input:focus,
select:focus {
    outline: 2px solid #4b5bdc;
    border-color: #4b5bdc;
}

.add-btn {
    grid-column: span 2;
    padding: 14px;
    background: #4b5bdc;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
    transition: 0.3s;
}

.add-btn:hover {
    background: #3444bd;
}

#errorMessage {
    grid-column: span 2;
    color: #e74c3c;
    font-size: 14px;
}


/* Transaction Section */

.transaction-section {
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.08);
}

.transaction-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
}

.transaction-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px;
    border-bottom: 1px solid #eee;
    gap: 15px;
}

.transaction-info h4 {
    margin-bottom: 6px;
}

.transaction-info p {
    color: #888;
    font-size: 13px;
}

.transaction-right {
    display: flex;
    align-items: center;
    gap: 15px;
}

.income {
    color: #27ae60;
    font-weight: bold;
}

.expense {
    color: #e74c3c;
    font-weight: bold;
}

.delete-btn {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 5px;
    cursor: pointer;
}

.delete-btn:hover {
    background: #c0392b;
}


/* Empty State */

.empty-message {
    text-align: center;
    padding: 35px 10px;
    color: #888;
    font-size: 16px;
}


/* Footer */

footer {
    text-align: center;
    padding: 20px;
    background: #4b5bdc;
    color: white;
    margin-top: 40px;
}


/* Dark Mode */

body.dark {
    background: #1e2433;
    color: white;
}

body.dark .card,
body.dark .form-section,
body.dark .transaction-section {
    background: #2d3548;
    color: white;
}

body.dark .card h3 {
    color: #ddd;
}

body.dark input,
body.dark select {
    background: #1e2433;
    color: white;
    border-color: #555;
}

body.dark .transaction-item {
    border-color: #555;
}

body.dark .transaction-info p {
    color: #bbb;
}

body.dark #themeToggle {
    background: #222;
    color: white;
}


/* Hover Effects */

button {
    transition: 0.3s;
}

button:focus-visible {
    outline: 3px solid #f39c12;
    outline-offset: 3px;
}


/* Responsive Design */

/* Tablets */

@media (max-width: 768px) {

    main {
        width: 92%;
    }

    .summary {
        grid-template-columns: repeat(2, 1fr);
    }

    .balance-card {
        grid-column: span 2;
    }

    header {
        padding: 20px 4%;
    }

}


/* Mobile Phones */

@media (max-width: 480px) {

    header {
        flex-direction: column;
        text-align: center;
    }

    header h1 {
        font-size: 22px;
    }

    .summary {
        grid-template-columns: 1fr;
    }

    .balance-card {
        grid-column: span 1;
    }

    form {
        grid-template-columns: 1fr;
    }

    .add-btn,
    #errorMessage {
        grid-column: span 1;
    }

    .form-section,
    .transaction-section {
        padding: 20px;
    }

    .transaction-item {
        align-items: flex-start;
        flex-direction: column;
    }

    .transaction-right {
        width: 100%;
        justify-content: space-between;
    }

    .header-buttons {
        flex-wrap: wrap;
        justify-content: center;
    }

}