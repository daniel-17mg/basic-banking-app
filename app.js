let input1 = document.getElementById("input1");
let input2 = document.getElementById("input2");
let input3 = document.getElementById("input3");
let input4 = document.getElementById("input4");
let accNo = document.getElementById("accNo");
let accHolder = document.getElementById("accHolder");
let current = document.getElementById("Current");

let deposit = document.getElementById("deposit");
let withdraw = document.getElementById("withdraw");
let transfer = document.getElementById("transfer");
let refresh = document.getElementById("refresh");

let balance = document.getElementById("balance");

let history = document.getElementById("history");

let balValue = Number(localStorage.getItem("balance") || 100.0);
// we use only one getitem bc both deposit and withdraw will update the same balance value
balance.innerText = `$${balValue.toFixed(2)}`;

history.innerHTML = localStorage.getItem("history") || "";

deposit.addEventListener("click", (e) => {
  e.preventDefault();
  let amount = Number(input1.value);

  balValue += amount;

  localStorage.setItem("balance", balValue);

  if (input1.value.trim() === "" || isNaN(amount)) {
    alert("Please enter a valid amount");
    return;
  }

  balance.innerText = `$${balValue.toFixed(2)}`;

    depositHistory()

  input1.value = "";
});

withdraw.addEventListener("click", (e) => {
  e.preventDefault();
  let amount2 = Number(input2.value);

  if (input2.value.trim() === "" || isNaN(amount2)) {
    alert("Please enter a valid amount");
    return;
  }

  if (amount2 > balValue) {
    alert("Not Enough Balance");
    return;
  }

  balValue -= amount2;
  localStorage.setItem("balance", balValue);

  balance.innerText = `$${balValue.toFixed(2)}`;

  withdrawHistory() 

  input2.value = "";
});

let lastTransfer = 0;

transfer.addEventListener("click", (e) => {
  let inputAccount = input3.value.trim();
    let inputAmount = input4.value.trim();
    e.preventDefault();


  // 5. Check if account number matches
  if (inputAccount !== accNo.value) {
    alert("Please enter the account number below");
    return; // stop execution
    }
    let amountTransfer = Number(inputAmount);
    if(amountTransfer <= 0 || isNaN(amountTransfer)) {
      alert("Please enter a valid amount to transfer");
      return; // stop execution
    }
  
  // 6. Check balance
  if (amountTransfer > balValue) {
    alert("Not Enough Balance");
    return; // stop execution
  }
  transferHistory()

  // 7. Proceed with transfer
  balValue -= amountTransfer;
  localStorage.setItem("balance", balValue);

  lastTransfer = amountTransfer;
  
  input3.value = "";
  input4.value = "";
  balance.innerText = `$${balValue.toFixed(2)}`;
});

refresh.addEventListener("click", (e) => { 
  e.preventDefault();
  let currentValue = Number(current.value.replace('$', ''));

  currentValue += lastTransfer;

  current.value = `$${currentValue.toFixed(2)}`;
});

function depositHistory() { 
  history.innerHTML += `
  <li class="flex justify-between border-b-2 border-gray-300 py-2">
   <h1 class="font-bold">INITIAL BALANCE</h1>
   <p class="text-green-400 font-bold">$${balValue.toFixed(2)}</p>
  </li>`

  localStorage.setItem("history", history.innerHTML);
}

function withdrawHistory() { 
  history.innerHTML += `
  <li class="flex justify-between border-b-2 border-gray-300 py-2">
   <h1 class="font-bold">WITHDRAW BALANCE</h1>
   <p class="text-red-500 font-bold">-$${Number(input2.value).toFixed(2)}</p>
  </li>`

  localStorage.setItem("history", history.innerHTML);
}

function transferHistory() { 
  history.innerHTML += `
  <li class="flex justify-between border-b-2 border-gray-300 py-2">
   <h1 class="font-bold">TRANSFER</h1>
   <p class="text-red-500 font-bold">-$${Number(input4.value).toFixed(2)}</p>
  </li>`

  localStorage.setItem("history", history.innerHTML);
}

// transferHistory()



// localStorage.clear()
