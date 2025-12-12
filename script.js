// =============================================
// 💰 EXCHANGE RATE CALCULATOR - EXPLAINED SIMPLY
// =============================================

// STEP 1: FIND ALL THE THINGS ON THE PAGE WE NEED TO USE
// -------------------------------------------------------

// Find the first dropdown (where we pick USD, EUR, etc.)
// It's like finding a toy box by its name tag "currency-one"
const currencyOne = document.getElementById('currency-one');

// Find the first number box where we type how much money we have
const amountOne = document.getElementById('amount-one');

// Find the second dropdown (the currency we want to convert TO)
const currencyTwo = document.getElementById('currency-two');

// Find the second number box that will show the converted amount
const amountTwo = document.getElementById('amount-two');

// Find the place where we show "1 USD = 0.95 EUR"
const rateEl = document.getElementById('rate');

// Find the "Swap" button
const swap = document.getElementById('swap');


// STEP 2: CREATE A FUNCTION THAT DOES THE MATH
// -------------------------------------------------------

// This function will:
// 1. Look at what currencies are selected
// 2. Ask the internet for today's exchange rate
// 3. Do the math
// 4. Show the answer on the page
function calculate() {

    // Get what's selected in the first dropdown
    // Example: "USD"
    const currency_one = currencyOne.value;

    // Get what's selected in the second dropdown
    // Example: "EUR"
    const currency_two = currencyTwo.value;

    // Ask the internet for exchange rates!
    // fetch() is like making a phone call to get information
    fetch(`https://open.exchangerate-api.com/v6/latest/${currency_one}`)

        // When we get a response, turn it into something we can read (JSON)
        // It's like translating a letter from another language
        .then(res => res.json())

        // Now we have the data! Let's use it
        .then(data => {

            // Print the data to the console so we can see it
            // (Press F12 in browser to see the console)
            console.log(data);

            // Find the exchange rate for our second currency
            // data.rates is like a list of all exchange rates
            // data.rates["EUR"] gives us the EUR rate
            const rate = data.rates[currency_two];

            // Show the exchange rate on the page
            // Example: "1 USD = 0.9500 EUR"
            // .toFixed(4) means show 4 numbers after the dot
            rateEl.innerText = `1 ${currency_one} = ${rate.toFixed(4)} ${currency_two}`;

            // Calculate the converted amount
            // If I have 100 USD and rate is 0.95, then 100 * 0.95 = 95 EUR
            // .toFixed(2) means show 2 numbers after the dot
            amountTwo.value = (amountOne.value * rate).toFixed(2);
        })

        // If something goes wrong (like no internet), show an error
        .catch(error => {
            console.error('Error fetching exchange rate:', error);
            rateEl.innerText = 'Error fetching rate';
        });
}


// STEP 3: MAKE THINGS HAPPEN WHEN USER DOES SOMETHING
// -------------------------------------------------------

// When user picks a different currency in dropdown 1 → recalculate
currencyOne.addEventListener('change', calculate);

// When user types a new number in box 1 → recalculate
amountOne.addEventListener('input', calculate);

// When user picks a different currency in dropdown 2 → recalculate
currencyTwo.addEventListener('change', calculate);

// When user types in box 2 → recalculate
amountTwo.addEventListener('input', calculate);

// When user clicks the "Swap" button:
swap.addEventListener('click', () => {

    // Save the first currency in a temporary place
    // (Like putting a toy in your pocket)
    const temp = currencyOne.value;

    // Put the second currency into the first dropdown
    currencyOne.value = currencyTwo.value;

    // Put the saved currency (from pocket) into the second dropdown
    currencyTwo.value = temp;

    // Now recalculate with the swapped currencies!
    calculate();
});


// STEP 4: CALCULATE WHEN PAGE FIRST LOADS
// -------------------------------------------------------

// Run calculate() right away so we see a result immediately
// Without this, the page would be blank until the user does something
calculate();
