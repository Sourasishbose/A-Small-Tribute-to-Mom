document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('bg-music');

    // Try to play immediately (may be blocked by browser)
    bgMusic.play().catch(() => {
        console.log("Autoplay blocked. Waiting for user interaction...");
    });

    // Ensure music starts after first user interaction
    document.body.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
        }
    }, { once: true });
});
