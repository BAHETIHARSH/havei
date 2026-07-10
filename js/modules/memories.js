import CONFIG from "../config.js";
import SlideShow from "../components/slideshow.js";

export default{

render(container,router){

	console.log('Memories: render() called');

container.innerHTML=`

<div class="memories-container">

<h1 class="memory-title">

Beautiful Memories

</h1>

<div class="memory-card">

<img
id="memoryImage"
class="memory-image"
src="">

<div class="memory-content">

<h2
id="memoryHeading"
class="memory-heading">
</h2>

<p
id="memoryText"
class="memory-text">
</p>

<div
id="memoryProgress"
class="memory-progress">
</div>

</div>

</div>

</div>

`;

const progress=document.getElementById("memoryProgress");

CONFIG.memories.forEach((_,i)=>{

const dot=document.createElement("div");

dot.className="memory-dot";

progress.appendChild(dot);

});

const dots=[...document.querySelectorAll(".memory-dot")];

const image=document.getElementById("memoryImage");

const heading=document.getElementById("memoryHeading");

const text=document.getElementById("memoryText");

const show=new SlideShow(CONFIG.memories);

show.start((item,index)=>{

	console.log('Memories: slide update', index, item && item.title);

	image.src=item.image;

	heading.textContent=item.title;

	text.textContent=item.text;

	dots.forEach(dot=>dot.classList.remove("active"));

	dots[index].classList.add("active");

});

// Add a visible Next button so the user controls advancing
const nextBtn = document.createElement('button');
nextBtn.id = 'memoryNext';
nextBtn.className = 'btn memory-next';
nextBtn.textContent = 'Next';

nextBtn.onclick = () => {

	console.log('Memories: Next clicked');

	nextBtn.disabled = true;

	show.stop();

	try { router.next(); } catch(e){ console.error(e); }

};

const content = document.querySelector('.memory-content');
if (content) content.appendChild(nextBtn);


}

}