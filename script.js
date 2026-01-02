// // Select DOM elements
// const form = document.getElementById("expense-form");
// const typeInput = document.getElementById("type");
// const titleInput = document.getElementById("title");
// const amountInput = document.getElementById("amount");
// const categoryInput = document.getElementById("category");

// const balanceEl = document.getElementById("balance-amount");
// const incomeEl = document.getElementById("income-amount");
// const expenseEl = document.getElementById("expense-amount");
// const listEl = document.getElementById("expense-list");
// const countBadge = document.getElementById("count-badge");

// // State
// let transactions = [];

// // Helpers
// function formatCurrency(num) {
//   return "₹" + num.toLocaleString("en-IN");
// }

// function renderEmptyState() {
//   if (transactions.length === 0) {
//     listEl.innerHTML = `<li class="empty-state">No transactions yet. Add your first one above.</li>`;
//   }
// }

// function updateSummary() {
//   let incomeTotal = 0;
//   let expenseTotal = 0;

//   transactions.forEach((tx) => {
//     if (tx.type === "income") {
//       incomeTotal += tx.amount;
//     } else {
//       expenseTotal += tx.amount;
//     }
//   });

//   const balance = incomeTotal - expenseTotal;

//   incomeEl.textContent = formatCurrency(incomeTotal);
//   expenseEl.textContent = formatCurrency(expenseTotal);
//   balanceEl.textContent = formatCurrency(balance);
// }

// function updateCount() {
//   const count = transactions.length;
//   countBadge.textContent = count === 1 ? "1 item" : `${count} items`;
// }

// function deleteTransaction(id) {
//   transactions = transactions.filter((tx) => tx.id !== id);
//   renderList();
// }

// function createListItem(tx) {
//   const li = document.createElement("li");
//   li.className = "expense-item";

//   const titleSpan = document.createElement("span");
//   titleSpan.className = "exp-title";
//   titleSpan.textContent = tx.title;

//   const categorySpan = document.createElement("span");
//   categorySpan.className = "exp-category";
//   categorySpan.textContent = tx.category;

//   const metaDiv = document.createElement("div");
//   metaDiv.className = "exp-meta";
//   const date = new Date(tx.createdAt);
//   metaDiv.textContent = `${date.toLocaleDateString("en-IN")} • ${tx.type.toUpperCase()}`;

//   const amountSpan = document.createElement("span");
//   amountSpan.className = "exp-amount " + (tx.type === "income" ? "income" : "expense");
//   amountSpan.textContent = formatCurrency(tx.amount);

//   const deleteBtn = document.createElement("button");
//   deleteBtn.className = "btn-delete";
//   deleteBtn.textContent = "✕";
//   deleteBtn.addEventListener("click", () => deleteTransaction(tx.id));

//   li.appendChild(titleSpan);
//   li.appendChild(categorySpan);
//   li.appendChild(metaDiv);
//   li.appendChild(amountSpan);
//   li.appendChild(deleteBtn);

//   return li;
// }

// function renderList() {
//   listEl.innerHTML = "";
//   if (transactions.length === 0) {
//     renderEmptyState();
//     updateSummary();
//     updateCount();
//     return;
//   }

//   // Newest first
//   const sorted = [...transactions].sort((a, b) => b.createdAt - a.createdAt);

//   sorted.forEach((tx) => {
//     const li = createListItem(tx);
//     listEl.appendChild(li);
//   });

//   updateSummary();
//   updateCount();
// }

// // Form submit handler
// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const title = titleInput.value.trim();
//   const amountValue = Number(amountInput.value);
//   const type = typeInput.value;
//   const category = categoryInput.value;

//   if (!title || !amountValue || amountValue <= 0) {
//     alert("Please enter a valid title and amount greater than 0.");
//     return;
//   }

//   const newTransaction = {
//     id: Date.now(),
//     title,
//     amount: amountValue,
//     type,
//     category,
//     createdAt: Date.now(),
//   };

//   transactions.push(newTransaction);

//   // Clear inputs
//   titleInput.value = "";
//   amountInput.value = "";
//   categoryInput.value = "Food";
//   typeInput.value = "expense";

//   renderList();
// });

// // Initial render
// renderEmptyState();
// updateSummary();
// updateCount();// HTML elements
var form = document.getElementById("expense-form");
var typeInput = document.getElementById("type");
var titleInput = document.getElementById("title");
var amountInput = document.getElementById("amount");
var categoryInput = document.getElementById("category");

var balanceEl = document.getElementById("balance-amount");
var incomeEl = document.getElementById("income-amount");
var expenseEl = document.getElementById("expense-amount");
var listEl = document.getElementById("expense-list");
var countBadge = document.getElementById("count-badge");

// ====== LOCAL STORAGE SE LOAD KARO ======
var saved = localStorage.getItem("transactions");
if (saved) {
  transactions = JSON.parse(saved); // string -> array
} else {
  transactions = [];
}

// Simple helper: number ko ₹ me convert kare
function formatCurrency(num) {
  return "₹" + num;
}

// Summary (income, expense, balance) update karna
function updateSummary() {
  var incomeTotal = 0;
  var expenseTotal = 0;

  for (var i = 0; i < transactions.length; i++) {
    var tx = transactions[i];
    if (tx.type === "income") {
      incomeTotal = incomeTotal + tx.amount;
    } else {
      expenseTotal = expenseTotal + tx.amount;
    }
  }

  var balance = incomeTotal - expenseTotal;

  incomeEl.textContent = formatCurrency(incomeTotal);
  expenseEl.textContent = formatCurrency(expenseTotal);
  balanceEl.textContent = formatCurrency(balance);
}

// Count badge update karna
function updateCount() {
  var count = transactions.length;
  if (count === 1) {
    countBadge.textContent = "1 item";
  } else {
    countBadge.textContent = count + " items";
  }
}

// ====== LOCAL STORAGE ME SAVE KARNE KA SIMPLE FUNCTION ======
function saveToStorage() {
  var str = JSON.stringify(transactions); // array -> string
  localStorage.setItem("transactions", str);
}

// List ko screen par dikhana
function renderList() {
  if (transactions.length === 0) {
    listEl.innerHTML = '<li class="empty-state">No transactions yet. Add your first one above.</li>';
    updateSummary();
    updateCount();
    return;
  }

  var html = "";

  for (var i = 0; i < transactions.length; i++) {
    var tx = transactions[i];

    var signClass = tx.type === "income" ? "income" : "expense";
    var typeText = tx.type === "income" ? "INCOME" : "EXPENSE";

    html =
      html +
      '<li class="expense-item">' +
      '<span class="exp-title">' + tx.title + "</span>" +
      '<span class="exp-category">' + tx.category + "</span>" +
      '<div class="exp-meta">' + typeText + "</div>" +
      '<span class="exp-amount ' + signClass + '">' + formatCurrency(tx.amount) + "</span>" +
      '<button class="btn-delete" data-id="' + tx.id + '">✕</button>' +
      "</li>";
  }

  listEl.innerHTML = html;

  updateSummary();
  updateCount();

  // Delete buttons ke liye click lagana
  var deleteButtons = document.getElementsByClassName("btn-delete");
  for (var j = 0; j < deleteButtons.length; j++) {
    deleteButtons[j].onclick = function () {
      var id = Number(this.getAttribute("data-id"));
      deleteTransaction(id);
    };
  }
}

// Delete karne ka basic function
function deleteTransaction(id) {
  var newArr = [];

  for (var i = 0; i < transactions.length; i++) {
    if (transactions[i].id !== id) {
      newArr.push(transactions[i]);
    }
  }

  transactions = newArr;
  saveToStorage();   // delete ke baad storage update
  renderList();
}

// Form submit
form.onsubmit = function (e) {
  e.preventDefault();

  var title = titleInput.value.trim();
  var amountValue = Number(amountInput.value);
  var type = typeInput.value;
  var category = categoryInput.value;

  if (!title || !amountValue || amountValue <= 0) {
    alert("Please enter a valid title and amount greater than 0.");
    return;
  }

  var newTransaction = {
    id: Date.now(),
    title: title,
    amount: amountValue,
    type: type,
    category: category
  };

  // Array me push
  transactions.push(newTransaction);

  // LocalStorage me save
  saveToStorage();

  // Inputs clear
  titleInput.value = "";
  amountInput.value = "";
  categoryInput.value = "Food";
  typeInput.value = "expense";

  // Screen update
  renderList();
};

// Page load pe list show karo (localStorage se aaye hue data ke sath)
renderList();
