var jumping = false;
let timerJump = null;

document.addEventListener("DOMContentLoaded", function(){
    const hiker = document.querySelector(".character img");
    if (!hiker.style.top) {
        hiker.style.top = "600px";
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
    let jumpdistance = base - 250;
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
    if(hikerY <= (fdistance+(jdistance/2))) {hiker.src = "gameSite\img\HikerJumpf1.png";}
    if(hikerY >= (fdistance+(jdistance/2))) {hiker.src = "gameSite\img\HikerJumpf2.png";}
    */
    timerJump = setInterval(function() {
        if (direction === "+") {hikerY-=2;}
        if (direction === "-") {hikerY+=2;}
        hiker.style.top = hikerY + "px";
        if (hikerY == jdistance) {
            direction = "-";
        }
        if (hikerY == fdistance) {
            clearInterval(timerJump);
            jumping = false;
            //hiker.src = "gameSite\img\HikerNeutral.png";
        }
    }, 5);
};