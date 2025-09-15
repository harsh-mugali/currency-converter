const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapBtn = document.getElementById("swap");

for(let select of dropdowns){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        } else if(select.name === "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async() =>{
    msg.innerText = "Loading...";
     let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (isNaN(amtVal) || amtVal <= 0) {
    document.getElementById("amount-error").style.display = "block";
    return;
    } else {
    document.getElementById("amount-error").style.display = "none";
    }

    try{
    const base = fromCurr.value.toLowerCase();
    const target = toCurr.value.toLowerCase();
    const URL = `${BASE_URL}/${base}.json`;

    let response = await fetch(URL);
    let data = await response.json();
    const rate = data[base][target];    

    let finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } catch(error){
        msg.innerText = "Error fetching rate. Try again later.";
        console.error("Fetch error:", error);
    } 
};

const updateFlag = (element) =>{
    let currCode = element.value;
    let cuntryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${cuntryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

swapBtn.addEventListener("click", () => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;
    updateFlag(fromCurr);
    updateFlag(toCurr);
    updateExchangeRate();
});


btn.addEventListener("click", (evt) =>{
    evt.preventDefault();
    updateExchangeRate();
});



window.addEventListener("load", () => {
    updateExchangeRate();
});