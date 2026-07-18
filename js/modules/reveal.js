import CONFIG from "../config.js";
import Fireworks from "../components/fireworks.js";

export default {

    render(container, router) {

        container.innerHTML = `

        <div class="book-container">

            <img
                class="book-cover"
                src="${CONFIG.book.cover}"
                alt="Book Cover">

            <h1 class="book-title">
                ${CONFIG.book.title}
            </h1>

            <p class="book-sub">

                Congratulations ${CONFIG.author.name}!

            </p>

            <p class="book-sub">

                🎉 You are now a Published Author 🎉

            </p>

         
            <img
                class="book-cover"
                src="${CONFIG.book.letter}"
                alt="Book Cover">

        </div>

        `;

        new Fireworks().launch();

        const btn = document.getElementById("visitWebsite");

        btn.style.marginTop = "50px";

        btn.onclick = () => {

            router.next();

        };

    }

}
