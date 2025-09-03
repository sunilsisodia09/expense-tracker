 let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    function renderTable() {
      const tbody = document.querySelector("#expenseTable tbody");
      tbody.innerHTML = "";
      let total = 0;

      expenses.forEach((exp, index) => {
        total += exp.amount;
        const row = `
          <tr>
            <td>${index + 1}</td>
            <td>₹${exp.amount.toFixed(2)}</td>
            <td>${exp.dateTime}</td>
            <td><button onclick="deleteExpense(${exp.id})">❌</button></td>
          </tr>
        `;
        tbody.innerHTML += row;
      });

      document.getElementById("total").innerText = total.toFixed(2);
      localStorage.setItem("expenses", JSON.stringify(expenses));
    }

    function addExpense() {
      const amountInput = document.getElementById("amountInput");
      const amount = parseFloat(amountInput.value);

      if (!amount || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
      }

      const now = new Date();
      const dateTime = now.toLocaleString();

      const expense = {
        id: Date.now(),
        amount: amount,
        dateTime: dateTime
      };

      expenses.unshift(expense); // add to beginning
      amountInput.value = "";
      renderTable();
    }

    function deleteExpense(id) {
      expenses = expenses.filter(exp => exp.id !== id);
      renderTable();
    }

    function clearAll() {
      if (confirm("Are you sure you want to clear all expenses?")) {
        expenses = [];
        renderTable();
      }
    }

    // Allow pressing Enter key to add
    document.getElementById("amountInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") addExpense();
    });

    // Initial render
    renderTable();