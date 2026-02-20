let expName = document.getElementById("name");
let amt = document.getElementById("amt");
let cat = document.getElementById("category");
let output = document.getElementById("output");
let html = "";
let expenses = [];

function addExpense() {
  expenses.push({
    expenseName: expName.value,
    amount: Number(amt.value),
    category: cat.value,
  });
  console.log(expenses);
  displayExpenses()
}

function displayExpenses() {
  html = `
        <tr>
            <th>Expense Name</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Action</th>
        </tr>`

    for(let i = 0; i < expenses.length; i++){
        html +=`<tr>
            <td>${expenses[i].expenseName}</td>
            <td>${expenses[i].amount}</td>
            <td>${expenses[i].category}</td>
            <td><button onclick="edit(${i})">Edit</button><button onclick="eDelete(${i})">Delete</button></td>
        </tr>
    `;
    }
 
  console.log(html);
  output.innerHTML = html;
}

function edit(index){
    let editName =prompt("Please enter the new expense name");
    let editAmount =prompt("Please enter the new amount");
    let editCategory =prompt("Please enter the new category");

    expenses[index].expenseName = editName;
    expenses[index].amount = editAmount;
    expenses[index].category = editCategory;
    displayExpenses()
}

function eDelete(index){
    expenses.splice(index,1)
    displayExpenses()
}
