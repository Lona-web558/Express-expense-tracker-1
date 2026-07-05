const form = document.getElementById("expenseForm");
const list = document.getElementById("expenseList");
const total = document.getElementById("total");

let expenses = [];

async function loadExpenses() {
    const res = await fetch("/api/expenses");
    expenses = await res.json();

    displayExpenses();
}

function displayExpenses() {

    list.innerHTML = "";

    let sum = 0;

    expenses.forEach(expense => {

        sum += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            ${expense.title} - $${expense.amount}

            <button
            class="delete"
            onclick="deleteExpense(${expense.id})">
            Delete
            </button>
        `;

        list.appendChild(li);
    });

    total.textContent = sum.toFixed(2);
}

form.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;

    await fetch("/api/expenses",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            title,
            amount
        })

    });

    form.reset();

    loadExpenses();

});

async function deleteExpense(id){

    await fetch(`/api/expenses/${id}`,{

        method:"DELETE"

    });

    loadExpenses();

}

loadExpenses();