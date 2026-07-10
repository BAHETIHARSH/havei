import Fireworks from "../components/fireworks.js";

export default{

render(container,router){

container.innerHTML=`

<div class="gift-container">

<h1 class="cake-title">

A Special Gift...

</h1>

<div
class="gift-box"
id="gift">

<div
class="box-lid"
id="lid">

<div class="ribbon-h"></div>

</div>

<div class="box-base">

<div class="ribbon-v"></div>

</div>

</div>

<p
style="margin-top:30px">

Click the gift 🎁

</p>

<div
id="flash"
class="flash">

</div>

</div>

`;

document
.getElementById("gift")
.onclick=()=>{

document
.getElementById("lid")
.classList.add("open");

new Fireworks().launch();

document
.getElementById("flash")
.classList.add("show");

setTimeout(()=>{

router.next();

},2200);

};

}

}