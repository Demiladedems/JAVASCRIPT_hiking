<<<<<<< HEAD
var cloud = new Image();
cloud.srcm = ""
=======
//Used The ZyLab to figure this all out

let timerId = null;

window.addEventListener("DOMContentLoaded", function() {
   document.addEventListener("click", jump);
});


function jump(){
    const img = document.querySelector("#characterImage");
    // Determine location of image
    let imgX = parseInt(img.style.left);
    let imgY = parseInt(img.style.top);

    imgX++;
    imgY++;

    img.style.left = imgX + "px";
    img.style.top = imgY + "px";
}

/*
function jump(){
    const img = document.querySelector("#characterImage");
    // Determine location of image
    let imgX = parseInt(img.style.left);
    let imgY = parseInt(img.style.top);

    apex = imgY + 30;
    if(timerId != null){clearInterval(timerId);}
    timerId = setInterval(function() {moveImage(0,apex)}, 10);
    timerId = setInterval(function() {moveImage(0,imgY)}, 10);
}

function moveImage(x, y) {
    const img = document.querySelector("#characterImage");
    // Determine location of image
    let imgX = parseInt(img.style.left);
    let imgY = parseInt(img.style.top);

    // Determine (x,y) coordinates that center the image 
    // around the clicked (x, y) coords
    const centerX = Math.round(x - (img.width / 2));
    const centerY = Math.round(y - (img.height / 2));

    // TODO: Add code here

    if(imgX == centerX && imgY == centerY){
        clearInterval(timerId);
        timerId = null;
        }

    // Move 1 pixel in both directions toward the click
    if (imgX < centerX) {
        imgX++;
    }
    else if (imgX > centerX) {
        imgX--;
    }

    if (imgY < centerY) {
        imgY++;
    }
    else if (imgY > centerY) {
        imgY--;
    }

    img.style.left = imgX + "px";
    img.style.top = imgY + "px";
}