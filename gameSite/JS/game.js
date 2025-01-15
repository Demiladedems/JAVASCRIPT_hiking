<<<<<<< HEAD
var cloud = new Image();
cloud.srcm = ""
=======
//Used The ZyLab to figure this all out

let timerId = null;

window.addEventListener("DOMContentLoaded", function() {
   document.addEventListener("click", startAnimation);
});

function startAnimation(e) {

   // Get mouse coordinates
   let clickX = e.clientX;
   let clickY = e.clientY;  
   
   // TODO: Modify the code below
   if(timerId != null){clearInterval(timerId);}
   timerId = setInterval(function() {moveImage(clickX,clickY)}, 10);
}

function jump() {
    const img = document.querySelector("");
    // Determine location of image
    let imgX = parseInt(img.style.left);
    let imgY = parseInt(img.style.top);

    // Determine (x,y) coordinates that center the image 
    // around the clicked (x, y) coords

    // TODO: Add code here
    if(imgX == centerX && imgY == centerY){
        clearInterval(timerId);
        timerId = null;
        }

    // Move 1 pixel in both directions toward the click
    if (imgX < centerX) {
        imgX++;
    }

    img.style.left = imgX + "px";
    img.style.top = imgY + "px";
}
>>>>>>> f9c6c3deb9faf537f866417cb4779d72500c6b93
