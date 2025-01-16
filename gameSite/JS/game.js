var jumping = false;
let timerJump = null;

document.addEventListener("DOMContentLoaded", function(){
    const hiker = document.querySelector(".character img");
    if (!hiker.style.top) {
        hiker.style.top = "70%";
    }

    document.addEventListener("keydown", function(check){
    if (check.key === " ") { 
        if(jumping == false){
        jump();
        }
        }
    })
});

function jump(){
    const hiker = document.querySelector(".character img");
    let base = parseInt(hiker.style.top);
    let jumpdistance = base - 50;
    let falldistance = base;
    if(jumping == false){
        jumping = true;

        clearInterval(timerJump);

        ascend(jumpdistance, falldistance)
    };
}

function ascend(jdistance, fdistance) {
    
    const hiker = document.querySelector(".character img");

    if (!hiker) {
        console.error("Hiker image not found!");
        return;
    }
    direction = "+"
    let hikerY = parseInt(hiker.style.top);
    /*
    if(hikerY <= (fdistance+(jdistance/2))) {hiker.src = "../img/HikerJumpf1.png";}
    if(hikerY >= (fdistance+(jdistance/2))) {hiker.src = "../img/HikerJumpf2.png";}
    */
    timerJump = setInterval(function() {
        if (direction === "+") {hikerY-=0.5;}
        if (direction === "-") {hikerY+=0.5;}
        hiker.style.top = hikerY + "%";
        if (hikerY == jdistance) {
            direction = "-";
        }
        if (hikerY == fdistance) {
            clearInterval(timerJump);
            jumping = false;
            //hiker.src = "../img/HikerNeutral.png";
        }
    }, 5);
};