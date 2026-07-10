/* ==========================================================
   FIREFLIES.JS
   ========================================================== */

export default class Fireflies {

    constructor(container, count = 20) {

        this.container = container;
        this.count = count;

        this.items = [];

    }

    generate() {

        this.container.innerHTML = "";

        for (let i = 0; i < this.count; i++) {

            const fly = document.createElement("div");

            fly.className = "firefly";

            fly.style.left = Math.random() * 100 + "%";
            fly.style.top = Math.random() * 100 + "%";

            this.container.appendChild(fly);

            this.items.push(fly);

        }

        this.animate();

    }

    animate() {

        setInterval(() => {

            this.items.forEach(fly => {

                const x = Math.random() * 100;
                const y = Math.random() * 100;

                fly.style.transition =
                    "all 6s ease-in-out";

                fly.style.left = x + "%";
                fly.style.top = y + "%";

            });

        }, 5000);

    }

}