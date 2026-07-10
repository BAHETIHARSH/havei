/* ==========================================================
   STARS.JS
   ========================================================== */

export default class Stars {

    constructor(container, count = 250) {

        this.container = container;
        this.count = count;

    }

    generate() {

        this.container.innerHTML = "";

        for (let i = 0; i < this.count; i++) {

            const star = document.createElement("div");

            star.className = "star";

            const size = Math.random() * 3 + 1;

            star.style.width = size + "px";
            star.style.height = size + "px";

            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";

            star.style.opacity = Math.random();

            star.style.animationDelay =
                Math.random() * 5 + "s";

            star.style.animationDuration =
                2 + Math.random() * 5 + "s";

            this.container.appendChild(star);

        }

    }

}