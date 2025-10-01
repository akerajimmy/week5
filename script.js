// =====================
// Part 1: Variables & Conditionals
// =====================
const checkEggsBtn = document.getElementById("checkEggsBtn");
const eggResult = document.getElementById("eggResult");

checkEggsBtn.addEventListener("click", function() {
    let chickenCount = Number(document.getElementById("chickenCount").value);
    let eggsPerChicken = 2;
    let totalEggs = chickenCount * eggsPerChicken;

    if (totalEggs >= 50) {
        eggResult.textContent = `Great! You have enough eggs: ${totalEggs}`;
    } else {
        eggResult.textContent = `Not enough eggs. Only ${totalEggs} collected.`;
    }
});

// =====================
// Part 2: Functions
// =====================
// Function to greet the farmer
function greetFarmer(name) {
    return `Hello ${name}, welcome to your poultry farm!`;
}

// Function to calculate total eggs
function calculateEggs(chickens, eggsPerChicken) {
    return chickens * eggsPerChicken;
}

const greetBtn = document.getElementById("greetBtn");
const greetResult = document.getElementById("greetResult");

greetBtn.addEventListener("click", function() {
    greetResult.textContent = greetFarmer("Ojara Martine");
});

// =====================
// Part 3: Loops
// =====================
const listChickensBtn = document.getElementById("listChickensBtn");
const chickenList = document.getElementById("chickenList");

listChickensBtn.addEventListener("click", function() {
    chickenList.innerHTML = ""; // clear previous list
    let chickens = ["Chick 1", "Chick 2", "Chick 3", "Chick 4", "Chick 5"];

    // Using for loop
    for (let i = 0; i < chickens.length; i++) {
        let li = document.createElement("li");
        li.textContent = chickens[i];
        chickenList.appendChild(li);
    }

    // Using forEach loop (another example
