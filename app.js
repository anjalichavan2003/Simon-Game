let gameSeq = [];
let userSeq = [];

let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0;

let hh2 = document.querySelector("h2");

//Step 1 Key Press -> Game started
document.addEventListener("keypress",function(){
   if(started == false){
    console.log("Game Started");
    started = true;

    levelUp();
   }
});

//Step 2 Random button flash level-1

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function levelUp(){
    level++;
    hh2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random()*3);
    let randColor = btns[randomIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    console.log(randomIdx);
    console.log(randColor);
    console.log(randBtn);
    btnFlash(randBtn);
}