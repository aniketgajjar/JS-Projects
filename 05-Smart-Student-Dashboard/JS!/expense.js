// ===== EXPENSE TRACKER =====

const expenseText = document.getElementById("expenseText");
const expenseAmount = document.getElementById("expenseAmount");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");

// Load expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
updateExpenses();

// Add expense
addExpenseBtn.addEventListener("click", () => {
    const text = expenseText.value.trim();
    const amount = Number(expenseAmount.value);

    if (text === "" || amount === 0) return;

    expenses.push({ text, amount });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    expenseText.value = "";
    expenseAmount.value = "";
    updateExpenses();
});

// Update UI
function updateExpenses() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${expense.text} - ₹${expense.amount}
            <button onclick="deleteExpense(${index})">❌</button>
        `;
        expenseList.appendChild(li);
    });

    totalAmount.innerText = total;
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    updateExpenses();
}