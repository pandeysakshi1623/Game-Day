let fromCountry = document.querySelector('#fromCountry')
let amt1 = document.querySelector('#amt1')
let country1 = document.querySelector('#country1')

let toCountry = document.querySelector('#toCountry')
let amt2 = document.querySelector('#amt2')
let country2 = document.querySelector('#country2')

let convertedValue = document.querySelector('#convertedValue')

let btn = document.querySelector('#btn')
let currObj = {}

const xhr = new XMLHttpRequest()
const xhr2 = new XMLHttpRequest()

xhr.open("GET"," Enter-your-api")

xhr.responseType = "json";

xhr.addEventListener('loadend',()=>{
    console.log("hello")

    let curr = xhr.response
    var currObj = curr.conversion_rates
    var currArr = Object.keys(currObj)
    fetchCountry(currArr)
})

xhr.send();

function fetchCountry(currArr){
    for(let country of currArr){
        const fromOption = document.createElement('option');
        fromOption.value = country;
        fromOption.textContent = country;
        country1.appendChild(fromOption);
        country1.addEventListener('change',()=>{
            let opt1 = country1.value
            console.log(opt1)
        })

        const toOption = document.createElement('option');
        toOption.value = country;
        toOption.textContent = country;
        country2.appendChild(toOption);
        country2.addEventListener('change',()=>{
            let opt2 = country2.value
            console.log(opt2)
        })
    }
}

async function convertCurrency(){
    if(amt1.value.length === 0){
        alert("Enter valid amount");
        return;
    }
    let rateFrom = country1.value
    let rateTo = country2.value;
    console.log(rateFrom,rateTo)
    
    let response=await fetch('https://v6.exchangerate-api.com/v6/--Enter your api code--/pair/'+rateFrom+'/'+rateTo)
    let value=await response.json()

    let baseValue = value.conversion_rate
    
    convertedValue.textContent = baseValue*amt1.value
    console.log(amt1.value)
}

btn.addEventListener('click',convertCurrency);
amt1.addEventListener('input', convertCurrency);
country1.addEventListener('change', convertCurrency);
country2.addEventListener('change', convertCurrency);