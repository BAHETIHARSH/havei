import CONFIG from "../config.js";

export default {

    render(container, router) {

        container.innerHTML = `

        <div class="flipbook-page">

            <div class="flipbook-header">

                <button class="btn btn-secondary" id="flipbookBack">
                    Back
                </button>

                <div class="flipbook-title">
                    <h2>${CONFIG.book.title}</h2>
                    <p>${CONFIG.book.subtitle}</p>
                </div>

            </div>

            <div class="flipbook-shell">

                <div class="book-spread" id="bookSpread">
                    <div class="book-page book-page-left" id="leftPage"></div>
                    <div class="book-page book-page-right" id="rightPage"></div>
                </div>

                <div class="flipbook-footer">
                    <button class="btn arrow-btn" id="prevPage">←</button>
                    <div class="page-indicator" id="pageIndicator"></div>
                    <button class="btn arrow-btn" id="nextPage">→</button>
                </div>

            </div>

        </div>

        `;

        const spreads = CONFIG.book.spreads || [];
        let position = -1;

        const leftPage = document.getElementById("leftPage");
        const rightPage = document.getElementById("rightPage");
        const bookSpread = document.getElementById("bookSpread");
        const prevButton = document.getElementById("prevPage");
        const nextButton = document.getElementById("nextPage");
        const pageIndicator = document.getElementById("pageIndicator");
        const backButton = document.getElementById("flipbookBack");

        const makeImageSide = (content) => content && content.image ? `
            <div class="page-image">
                <img src="${content.image}" alt="${content.caption || CONFIG.book.title}">
                ${content.caption ? `<p class="image-caption">${content.caption}</p>` : ""}
            </div>
        ` : `
            <div class="page-content placeholder">
                <p>Turn the page to continue...</p>
            </div>
        `;

        const renderPage = () => {

            const total = spreads.length;
            const isFront = position === -1;
            const isBack = position === total;

            if (isFront) {
                bookSpread.classList.add("single-page");
                leftPage.innerHTML = `
                    <div class="page-cover front-cover">
                        <img src="${CONFIG.book.coverImage}" alt="Book Cover">
                        <div class="cover-copy">
                            <h3>${CONFIG.book.title}</h3>
                            <p>${CONFIG.book.subtitle}</p>
                            <span>By ${CONFIG.author.name}</span>
                        </div>
                    </div>
                `;
                rightPage.innerHTML = "";
            } else if (isBack) {
                bookSpread.classList.add("single-page");
                leftPage.innerHTML = `
                    <div class="page-cover back-cover">
                        <img src="${CONFIG.book.backCoverImage}" alt="Back Cover">
                        <div class="cover-copy">
                            <h3>The End</h3>
                            <p>Thank you for reading this story of love, memory, and celebration.</p>
                        </div>
                    </div>
                `;
                rightPage.innerHTML = "";
            } else {
                bookSpread.classList.remove("single-page");
                const spread = spreads[position];
                leftPage.innerHTML = makeImageSide(spread.left);
                rightPage.innerHTML = makeImageSide(spread.right);
            }

            prevButton.disabled = position <= -1;
            nextButton.disabled = position >= total;
            pageIndicator.textContent = isFront
                ? "Cover"
                : isBack
                    ? "Back Cover"
                    : `Page ${position * 2 + 1} - ${position * 2 + 2}`;

        };

        const animateTurn = (direction, callback) => {
            bookSpread.classList.add(direction === "next" ? "turning-next" : "turning-prev");
            setTimeout(() => {
                bookSpread.classList.remove("turning-next", "turning-prev");
                callback();
            }, 320);
        };

        prevButton.onclick = () => {
            if (position > -1) {
                animateTurn("prev", () => {
                    position -= 1;
                    renderPage();
                });
            }
        };

        nextButton.onclick = () => {
            if (position < spreads.length) {
                animateTurn("next", () => {
                    position += 1;
                    renderPage();
                });
            }
        };

        backButton.onclick = () => {
            router.show("author");
        };

        renderPage();

    }

};
