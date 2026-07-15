/* ==========================================================
   ROUTER.JS
   Scene Manager
   ========================================================== */

import Intro from "./modules/intro.js";

export default class Router {

    constructor() {

        this.currentScene = null;

        this.scenes = {

            intro: document.getElementById("scene-intro"),

            cake: document.getElementById("scene-cake"),

            memories: document.getElementById("scene-memories"),

            countdown: document.getElementById("scene-countdown"),

            gift: document.getElementById("scene-gift"),

            book: document.getElementById("scene-book"),

            author: document.getElementById("scene-author"),

            flipbook: document.getElementById("scene-flipbook")

        };

    }

    /* ---------------------------------------------
       Start Application
    --------------------------------------------- */

    start() {

        this.show("intro");

    }

    /* ---------------------------------------------
       Hide every scene
    --------------------------------------------- */

    hideAll() {

        Object.values(this.scenes).forEach(scene => {

            scene.classList.remove("active");

        });

    }

    /* ---------------------------------------------
       Show Scene
    --------------------------------------------- */

    show(sceneName) {

        this.hideAll();

        const scene = this.scenes[sceneName];

        if (!scene) {

            console.error("Scene not found:", sceneName);

            return;

        }

        scene.classList.add("active");

        this.currentScene = sceneName;

        console.log("Router: showing scene", sceneName);

        this.loadModule(sceneName);

    }

    /* ---------------------------------------------
       Load Scene Module
    --------------------------------------------- */

    async loadModule(sceneName) {

        switch (sceneName) {

            case "intro":

                Intro.render(this.scenes.intro, this);

                break;

            case "cake":

                const Cake =
                    (await import("./modules/cake.js")).default;

                Cake.render(this.scenes.cake, this);

                break;

            case "memories":

                const Memories =
                    (await import("./modules/memories.js")).default;

                Memories.render(this.scenes.memories, this);

                break;

            case "countdown":

                const Countdown =
                    (await import("./modules/countdown.js")).default;

                Countdown.render(this.scenes.countdown, this);

                break;

            case "gift":

                const Gift =
                    (await import("./modules/gift.js")).default;

                Gift.render(this.scenes.gift, this);

                break;

            case "book":

                const Reveal =
                    (await import("./modules/reveal.js")).default;

                Reveal.render(this.scenes.book, this);

                break;

            case "author":

                const Author =
                    (await import("./modules/author.js")).default;

                Author.render(this.scenes.author, this);

                break;

            case "flipbook":

                const Flipbook =
                    (await import("./modules/flipbook.js")).default;

                Flipbook.render(this.scenes.flipbook, this);

                break;

        }

    }

    /* ---------------------------------------------
       Next Scene
    --------------------------------------------- */

    next() {

        const order = [

            "intro",

            "cake",

            "memories",

            "countdown",

            "gift",

            "book",

            "author",

            "flipbook"

        ];

        const currentIndex =
            order.indexOf(this.currentScene);

        if (currentIndex === -1) return;

        if (currentIndex + 1 >= order.length) return;

        const nextScene = order[currentIndex + 1];
        console.log("Router: moving from", this.currentScene, "to", nextScene);
        this.show(nextScene);

    }

    /* ---------------------------------------------
       Previous Scene
    --------------------------------------------- */

    previous() {

        const order = [

            "intro",

            "cake",

            "memories",

            "countdown",

            "gift",

            "book",

            "author",

            "flipbook"

        ];

        const currentIndex =
            order.indexOf(this.currentScene);

        if (currentIndex <= 0) return;

        this.show(order[currentIndex - 1]);

    }

}