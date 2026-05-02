function loadTransactions() {
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    let list = document.getElementById("transactions");
    list.innerHTML = "";

    transactions.forEach(t => {
        let li = document.createElement("li");

        li.innerHTML = `
            <div class="transaction">
                <div class="left">
                    <span class="title">${t.text}</span>
                    <span class="date">${t.date}</span>
                </div>
            </div>
        `;

        list.appendChild(li);
    });
}

// navigation
function goHome() {
    window.location.href = "dashboard.html";
}

function goProfile() {
    window.location.href = "profile.html";
}

// load when page opens
loadTransactions();