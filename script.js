// Digital Signage Helper
// Ensures the app fits the screen and handles resizing if necessary

console.log('Hello World App Loaded');

// Function to adjust layout if needed on resize
function adjustLayout() {
    const app = document.getElementById('app');
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    console.log(`Viewport Size: ${width}x${height}`);
    
    // Example: If the aspect ratio is extremely tall or wide, we might want to adjust font size differently
    // For now, CSS vmin/vw handles this well, but this is a placeholder for logic.
}

window.addEventListener('resize', adjustLayout);
adjustLayout();
