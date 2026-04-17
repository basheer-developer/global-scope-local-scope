// 🌍 GLOBAL VARIABLE
var bankName = "HBL Bank";
var totalBalance = 10000;

function deposit(amount) {

    
    var newBalance = totalBalance + amount;

    console.log("Bank: " + bankName);
    console.log("Deposited: " + amount);
    console.log("New Balance: " + newBalance);
}

function showBalance() {
    console.log("Current Balance: " + totalBalance);
}
 
deposit(2000);
showBalance();

