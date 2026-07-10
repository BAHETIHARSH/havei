/* ==========================================================
   INTRO MODULE
   ========================================================== */

import CONFIG from "../config.js";

import Stars from "../components/stars.js";
import Fireflies from "../components/fireflies.js";

export default {

    render(container, router) {

        container.innerHTML = `

            <div class="intro-screen">

                <div id="stars"></div>

                <div id="fireflies"></div>

                <div class="moon"></div>

                <div class="intro-content">

                    <h1 class="hero-title">
                        ${CONFIG.book.title}
                    </h1>

                    <p
                        id="storyText"
                        class="hero-subtitle">
                    </p>

                    <button
                        id="beginJourney"
                        class="btn hidden">

                        ✨ Begin The Journey

                    </button>

                </div>

            </div>

        `;

        new Stars(
            document.getElementById("stars"),
            CONFIG.particles.stars
        ).generate();

        new Fireflies(
            document.getElementById("fireflies"),
            CONFIG.particles.fireflies
        ).generate();

        this.startStory(router);

    },

    startStory(router) {

        const story = CONFIG.intro;

        const text = document.getElementById("storyText");

        const button =
            document.getElementById("beginJourney");

        let index = 0;

        const nextLine = () => {

            if (index >= story.length) {

                button.classList.remove("hidden");

                button.classList.add("zoom-in");

                return;

            }

            this.typeWriter(
                story[index],
                text,
                () => {

                    index++;

                    setTimeout(nextLine, 1800);

                }
            );

        };

        nextLine();

        button.onclick = () => {

            router.next();

        };

    },

    typeWriter(text, element, done) {

        element.innerHTML = "";

        let i = 0;

        const timer = setInterval(() => {

            element.innerHTML += text.charAt(i);

            i++;

            if (i >= text.length) {

                clearInterval(timer);

                done();

            }

        }, 40);

    }

};