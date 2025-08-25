document.getElementById("add-money-btn").addEventListener("click",function(e){
    e.preventDefault()
    console.log("Add Money button clicked")
    const bank = document.getElementById("bank").value
    const accountNumber = document.getElementById("account-number").value
    const amount = parseInt(document.getElementById("add-amount").value)

    const pin = document.getElementById("add-pin").value
    console.log(bank, accountNumber, amount, pin)

    const availablebalance = parseInt(document.getElementById("available-balance").innerText)

    console.log(availablebalance)

    const totalnewbalance = availablebalance + amount
    document.getElementById("available-balance").innerText = totalnewbalance
})