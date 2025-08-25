// login button functionality
document.getElementById("loginbutton").addEventListener("click", function(e){
    e.preventDefault()
    const mobileNumber = 12345678910
    const pin = 1234
    const mobilenumbervalue = document.getElementById("mobile-number").value 
    const valueconvert = parseInt(mobilenumbervalue)
    const pinnumbervalue = document.getElementById("pin-number").value
    const pinconvert = parseInt(pinnumbervalue)

    console.log(valueconvert, pinconvert)


    if(mobileNumber === valueconvert && pin === pinconvert){
        window.location.href = "./home.html"
    } else {
        alert("Invalid mobile number or PIN. Please try again.")
    }
})