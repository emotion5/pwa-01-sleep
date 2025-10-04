document.addEventListener('DOMContentLoaded', () => {
    const sounds = {
        'rain': document.getElementById('audio-rain'),
        'snow': document.getElementById('audio-snow'),
        'stream': document.getElementById('audio-stream'),
        'birds': document.getElementById('audio-birds'),
    };

    const buttons = {
        'rain': document.getElementById('btn-rain'),
        'snow': document.getElementById('btn-snow'),
        'stream': document.getElementById('btn-stream'),
        'birds': document.getElementById('btn-birds'),
    };

    let currentlyPlaying = null;

    const toggleSound = (soundKey) => {
        const soundToPlay = sounds[soundKey];
        const buttonToActivate = buttons[soundKey];

        // Case 1: A sound is currently playing
        if (currentlyPlaying && currentlyPlaying.sound !== soundToPlay) {
            currentlyPlaying.sound.pause();
            currentlyPlaying.button.classList.remove('playing');
        }

        // Case 2: The clicked sound is already playing, so we pause it
        if (currentlyPlaying && currentlyPlaying.sound === soundToPlay) {
            soundToPlay.pause();
            currentlyPlaying = null;
            buttonToActivate.classList.remove('playing');
        } 
        // Case 3: No sound is playing, or a different one was, so we play the new one
        else {
            soundToPlay.play();
            currentlyPlaying = { sound: soundToPlay, button: buttonToActivate };
            buttonToActivate.classList.add('playing');
        }
    };

    // Add event listeners to all buttons
    for (const key in buttons) {
        buttons[key].addEventListener('click', () => toggleSound(key));
    }

    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
});
