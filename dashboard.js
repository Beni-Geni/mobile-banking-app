const USER_PIN = "0000";
let balance = localStorage.getItem("balance");

if (balance === null) {
    balance = 10000;
} else {
    balance = parseInt(balance);
}

function updateBalance() {
    document.getElementById("balance").innerText = balance.toLocaleString()  + " ETB";
    localStorage.setItem("balance", balance);
}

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
        <div class="right style="color:${amountColor}">
            ${t.type === "send" ? "- ETB" : "+ ETB"}
        </div>
    </div>
`;

        // 🎨 Color based on type
        if (t.type === "send") {
            li.style.borderLeft = "5px solid red";
        } else if (t.type === "airtime") {
            li.style.borderLeft = "5px solid green";
        }

        list.appendChild(li);
    });

}

function sendMoney() {
    let receiver = document.getElementById("receiver").value;
    let amount = parseInt(document.getElementById("amount").value);

    if (!receiver || isNaN(amount) || amount <= 0) {
        alert("Enter valid data");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    // 🔐 Ask for PIN
    let pin = prompt("Enter your PIN to confirm:");

    if (pin !== USER_PIN) {
        alert("Incorrect PIN!");
        return;
         }
         // proceed if PIN is correct
    balance -= amount;

   const now =new Date().toLocaleString();

   let transaction = {
       type: "send",
       text: "sent "+ amount + " ETB to " +receiver,
       date: now
   }
   let transactions =JSON.parse(localStorage.getItem("transactions")) || [];
   transactions.push(transaction);
   localStorage.setItem("transactions",JSON.stringify(transactions));

    updateBalance();
    loadTransactions();

    document.getElementById("receiver").value = "";
    document.getElementById("amount").value = "";
}
 
function buyAirtime() {
    let phone = document.getElementById("phone").value;
    let amount = parseInt(document.getElementById("AirtimeAmount").value);

    if (!phone || isNaN(amount) || amount <= 0) {
        alert("Enter valid data");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    // 🔐 PIN confirmation
    let pin = prompt("Enter your PIN:");

    if (pin !== USER_PIN) {
        alert("Incorrect PIN!");
        return;
    }

    // deduct balance
    balance -= amount;

    const now = new Date(). toLocaleString();
    let transaction = {
        type: "airtime",
        text: "Bought airtime" + amount + "ETB for " + phone,
        date: now
    };

    let transactions =JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push(transaction);
    localStorage.setItem("transactions",JSON.stringify(transactions));

    updateBalance();
    loadTransactions();

    document.getElementById("phone").value = "";
    document.getElementById("AirtimeAmount").value = "";
}  

let isHidden = false;

function toggleBalance() {
    let balanceText = document.getElementById("balance");

    if (isHidden) {
        balanceText.innerText = balance.toLocaleString() + " ETB";
        isHidden = false;
    } else {
        balanceText.innerText = "****";
        isHidden = true;
    }
}

function goProfile() {
    window.location.href = "profile.html";
}

function goHome() {
    window.location.href = "dashboard.html";
}

function goProfile() {
    window.location.href = "profile.html";
}

function goHistory() {
    alert("History page coming soon!");
    window.location.href = "history.html";
}


function logout() {
    window.location.href = "index.html";
}

// initialize
updateBalance();
loadTransactions();