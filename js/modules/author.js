import CONFIG from "../config.js";

export default {

    render(container, router){

        container.innerHTML=`

<div class="author-page">

<div class="author-header">

<img
class="author-image"
src="${CONFIG.author.profileImage}">

<h1 class="author-name">

${CONFIG.author.name}

</h1>

<p class="author-tag">

${CONFIG.author.tagline}

</p>

</div>

<div class="section">

<h2 class="section-title">

About the Book

</h2>

<div class="book-card">

<img
class="book-cover-small"
src="${CONFIG.book.cover}">

<div class="book-description">

<h2>

${CONFIG.book.title}

</h2>

<p>

${CONFIG.book.subtitle}

</p>

<br>

<p>

Edition :
${CONFIG.book.edition}

</p>

<p>

Published :
${CONFIG.book.publishDate}

</p>

<p>

Pages :
${CONFIG.book.pages}

</p>

<div class="action-buttons">

<button
class="btn"
 id="readBookBtn">

Read Book

</button>

<button
class="btn">

Gallery

</button>

<button
class="btn">

Contact

</button>

</div>

</div>

</div>

</div>

</div>

`;

        const readBtn = document.getElementById("readBookBtn");
        if (readBtn) {
            readBtn.onclick = () => {
                router.show("flipbook");
            };
        }

    }

}