/* ==========================================================
   APP.JS
   Main Application Controller
   ========================================================== */

import CONFIG from "./config.js";
import Router from "./router.js";

class App {

    constructor() {

        this.router = new Router();

        this.loader = document.getElementById("loader");

        this.progress = document.getElementById("loader-progress");

        this.bgMusic = document.getElementById("bgMusic");

        this.effectPlayer = document.getElementById("effectPlayer");

    }

    async start() {

        console.log("Launching Pallavi's Birthday Experience...");

        this.initializeMusic();

        await this.runLoader();

        this.router.start();

    }

    initializeMusic() {

        this.bgMusic.preload = "auto";
        this.bgMusic.src = CONFIG.music.background;
        this.bgMusic.volume = CONFIG.music.volume;
        this.bgMusic.muted = false;

        this.bgMusic.addEventListener("play", () => {
            console.log("Background music started");
        });

        this.bgMusic.addEventListener("error", () => {
            console.error("Background music failed to load", this.bgMusic.error);
        });

        const startMusic = () => {
            if (this.bgMusic.paused) {
                this.bgMusic.play().catch(err => {
                    console.warn("Background music play prevented:", err);
                });
            }
        };

        startMusic();

        document.addEventListener("click", startMusic, { once: true });
        document.addEventListener("touchstart", startMusic, { once: true });
        document.addEventListener("keydown", startMusic, { once: true });

    }

    runLoader() {

        return new Promise(resolve => {

            let value = 0;

            const timer = setInterval(() => {

                value++;

                this.progress.style.width = value + "%";

                if (value >= 100) {

                    clearInterval(timer);

                    setTimeout(() => {

                        this.loader.classList.add("fade-out");

                        setTimeout(() => {

                            this.loader.remove();

                            resolve();

                        }, 800);

                    }, 400);

                }

            }, CONFIG.timing.loader / 100);

        });

    }

}

/* ==========================================================
   START APPLICATION
   ========================================================== */

window.addEventListener("DOMContentLoaded", () => {

    const app = new App();

    app.start();

});