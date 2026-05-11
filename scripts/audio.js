/**
 * Cyberpunk Portfolio - Fixed Audio Manager
 * Global access + tab click music + color change sound
 */

class AudioManager {

    constructor() {

        this.audioContext = null;
        this.masterGain = null;
        this.musicGain = null;
        this.sfxGain = null;

        this.isPlaying = false;
        this.musicVolume = 0.3;
        this.sfxVolume = 0.5;

        this.init();

    }

    init() {

        try {

            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

            this.masterGain = this.audioContext.createGain();
            this.musicGain = this.audioContext.createGain();
            this.sfxGain = this.audioContext.createGain();

            this.musicGain.connect(this.masterGain);
            this.sfxGain.connect(this.masterGain);
            this.masterGain.connect(this.audioContext.destination);

            this.masterGain.gain.value = 1;
            this.musicGain.gain.value = 0;
            this.sfxGain.gain.value = this.sfxVolume;

            this.createAmbientMusic();

        }
        catch(e) {

            console.log("Audio not supported", e);

        }

    }

    createAmbientMusic() {

        const osc1 = this.audioContext.createOscillator();
        const osc2 = this.audioContext.createOscillator();
        const gain1 = this.audioContext.createGain();
        const gain2 = this.audioContext.createGain();

        osc1.type = "sine";
        osc2.type = "triangle";

        osc1.frequency.value = 110;
        osc2.frequency.value = 220;

        gain1.gain.value = 0.05;
        gain2.gain.value = 0.03;

        osc1.connect(gain1);
        osc2.connect(gain2);

        gain1.connect(this.musicGain);
        gain2.connect(this.musicGain);

        osc1.start();
        osc2.start();

        this.osc1 = osc1;
        this.osc2 = osc2;

    }

    playAmbientMusic() {

        if (!this.audioContext) return;

        if (this.audioContext.state === "suspended") {

            this.audioContext.resume();

        }

        this.musicGain.gain.linearRampToValueAtTime(
            this.musicVolume,
            this.audioContext.currentTime + 1
        );

        this.isPlaying = true;

    }

    stopAmbientMusic() {

        if (!this.audioContext) return;

        this.musicGain.gain.linearRampToValueAtTime(
            0,
            this.audioContext.currentTime + 1
        );

        this.isPlaying = false;

    }

    toggleMusic() {

        if (this.isPlaying) {

            this.stopAmbientMusic();

        }
        else {

            this.playAmbientMusic();

        }

    }

    playUISound() {

        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.type = "square";
        osc.frequency.setValueAtTime(800, this.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
            200,
            this.audioContext.currentTime + 0.1
        );

        gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.01,
            this.audioContext.currentTime + 0.1
        );

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start();
        osc.stop(this.audioContext.currentTime + 0.1);

    }

}


/* GLOBAL ACCESS */
window.audioManager = null;


/* INIT AUDIO */
document.addEventListener("DOMContentLoaded", () => {

    window.audioManager = new AudioManager();


    /* RESUME AUDIO ON USER CLICK */
    document.addEventListener("click", () => {

        if (window.audioManager.audioContext.state === "suspended") {

            window.audioManager.audioContext.resume();

        }

    });


    /* NAV TAB CLICK MUSIC */
    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            window.audioManager.playAmbientMusic();
            window.audioManager.playUISound();

        });

    });


    /* MUSIC BUTTON */
    const musicBtn = document.getElementById("music-toggle");

    if (musicBtn) {

        musicBtn.addEventListener("click", () => {

            window.audioManager.toggleMusic();

            if (window.audioManager.isPlaying) {

                musicBtn.innerHTML =
                    '<i class="fas fa-volume-up"></i>';

            }
            else {

                musicBtn.innerHTML =
                    '<i class="fas fa-volume-mute"></i>';

            }

        });

    }


    /* PLAY PAUSE BUTTON */
    const playPauseBtn = document.getElementById("play-pause-btn");

    if (playPauseBtn) {

        playPauseBtn.addEventListener("click", () => {

            window.audioManager.toggleMusic();

            if (window.audioManager.isPlaying) {

                playPauseBtn.innerHTML =
                    '<i class="fas fa-pause"></i>';

            }
            else {

                playPauseBtn.innerHTML =
                    '<i class="fas fa-play"></i>';

            }

        });

    }

});