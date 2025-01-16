document.addEventListener('DOMContentLoaded', () => {
    const background = document.querySelector('#mountainBackground');

    let position = 0;
    const speed = 1;  // Adjust this to change the speed of the animation

    function animateBackground() {
        position -= speed;
        background.style.backgroundPosition = `${position}px 0`;

        // Loop the animation
        if (position <= -background.offsetWidth) {
            position = 0; // Reset to the starting position once the image is fully scrolled
        }

        requestAnimationFrame(animateBackground);
    }

    animateBackground();
});