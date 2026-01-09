//html
const amountEl = document.getElementById("amount"); 
const clickVEl = document.getElementById("clickValue");
const clickAVEl = document.getElementById("autoClickValue");

//shop html
const clicker = document.getElementById("clicker");   

const clickPEL = document.getElementById("clickPower");   
const clickPCEl = document.getElementById("clickPowerCost"); 

const clickAEl = document.getElementById("autoClick");
const clickACEl = document.getElementById("autoClickCost");

const win = document.getElementById("win");
const winCost = document.getElementById("winCost");

//game variables
let amount = 0;   

let clickP = 1;           
let clickPC = 10;      
let clickPCL = 1;   

let clickA = 0;
let clickAC = 25;
let clickACL = 1;

let winC = 1000;

//initial display
amountEl.innerText = amount;
clickVEl.innerText = clickPCL;
clickAVEl.innerText = clickACL;

clickPCEl.innerText = clickPC;
clickACEl.innerText = clickAC;

winCost.innerText = winC;
//functions
function increaseAmount() {
    amount = amount + clickP;
    amountEl.innerText = amount; 
}
function autoClick() {
    let autoCPS = clickA;
    amount = amount + autoCPS;
    amountEl.innerText = amount;
}

function increaseClick() {
    if (amount >= clickPC) {
        amount = amount - clickPC;

        clickP = clickP + 1;
        clickPC = clickPC * 2; 
        clickPCL = clickPCL + 1;

        amountEl.innerText = amount;
        clickPCEl.innerText = clickPC;
        clickVEl.innerText = clickPCL;
    } else {
        alert("Not enough clicks!");
    }
}
function increaseAutoClick() {
    if (amount >= clickAC) {
        amount = amount - clickAC;

        clickA = clickA + clickACL;
        clickAC = clickAC + clickA * 10;
        clickACL = clickACL + 1;

        amountEl.innerText = amount;
        clickACEl.innerText = clickAC;
        clickAVEl.innerText = clickACL;
    } else {
        alert("Not enough clicks!");
    }
}
function winner() {
    if (amount >= winC) {
        amount = amount - winC;
        const overlay = document.getElementById("winOverlay");
        overlay.style.display = "flex";
    } else {
        alert("Not enough clicks!");
    }
}
//event listeners
clicker.onclick = increaseAmount; 
clickPEL.onclick = increaseClick; 
clickAEl.onclick = increaseAutoClick;

win.onclick = winner;

//loops
setInterval(autoClick, 1000)