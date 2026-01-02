// Select DOM elements
const form = document.getElementById("expense-form");
const typeInput = document.getElementById("type");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

const balanceEl = document.getElementById("balance-amount");
const incomeEl = document.getElementById("income-amount");
const expenseEl = document.getElementById("expense-amount");
const listEl = document.getElementById("expense-list");
const countBadge = document.getElementById("count-badge");

// State
let transactions = [];

// Helpers
function formatCurrency(num) {
  return "₹" + num.toLocaleString("en-IN");
}

function renderEmptyState() {
  if (transactions.length === 0) {
    listEl.innerHTML = `<li class="empty-state">No transactions yet. Add your first one above.</li>`;
  }
}

function updateSummary() {
  let incomeTotal = 0;
  let expenseTotal = 0;

  transactions.forEach((tx) => {
    if (tx.type === "income") {
      incomeTotal += tx.amount;
    } else {
      expenseTotal += tx.amount;
    }
  });

  const balance = incomeTotal - expenseTotal;

  incomeEl.textContent = formatCurrency(incomeTotal);
  expenseEl.textContent = formatCurrency(expenseTotal);
  balanceEl.textContent = formatCurrency(balance);
}

function updateCount() {
  const count = transactions.length;
  countBadge.textContent = count === 1 ? "1 item" : `${count} items`;
}

function deleteTransaction(id) {
  transactions = transactions.filter((tx) => tx.id !== id);
  renderList();
}

function createListItem(tx) {
  const li = document.createElement("li");
  li.className = "expense-item";

  const titleSpan = document.createElement("span");
  titleSpan.className = "exp-title";
  titleSpan.textContent = tx.title;

  const categorySpan = document.createElement("span");
  categorySpan.className = "exp-category";
  categorySpan.textContent = tx.category;

  const metaDiv = document.createElement("div");
  metaDiv.className = "exp-meta";
  const date = new Date(tx.createdAt);
  metaDiv.textContent = `${date.toLocaleDateString("en-IN")} • ${tx.type.toUpperCase()}`;

  const amountSpan = document.createElement("span");
  amountSpan.className = "exp-amount " + (tx.type === "income" ? "income" : "expense");
  amountSpan.textContent = formatCurrency(tx.amount);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "✕";
  deleteBtn.addEventListener("click", () => deleteTransaction(tx.id));

  li.appendChild(titleSpan);
  li.appendChild(categorySpan);
  li.appendChild(metaDiv);
  li.appendChild(amountSpan);
  li.appendChild(deleteBtn);

  return li;
}

function renderList() {
  listEl.innerHTML = "";
  if (transactions.length === 0) {
    renderEmptyState();
    updateSummary();
    updateCount();
    return;
  }

  // Newest first
  const sorted = [...transactions].sort((a, b) => b.createdAt - a.createdAt);

  sorted.forEach((tx) => {
    const li = createListItem(tx);
    listEl.appendChild(li);
  });

  updateSummary();
  updateCount();
}

// Form submit handler
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amountValue = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;

  if (!title || !amountValue || amountValue <= 0) {
    alert("Please enter a valid title and amount greater than 0.");
    return;
  }

  const newTransaction = {
    id: Date.now(),
    title,
    amount: amountValue,
    type,
    category,
    createdAt: Date.now(),
  };

  transactions.push(newTransaction);

  // Clear inputs
  titleInput.value = "";
  amountInput.value = "";
  categoryInput.value = "Food";
  typeInput.value = "expense";

  renderList();
});

// Initial render
renderEmptyState();
updateSummary();
updateCount();
