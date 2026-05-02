function login() {
    let account = document.getElementById("account").value;
    let pin = document.getElementById("pin").value;

    if(account === "12345" && pin === "0000") {
        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid account or PIN");
    }
}