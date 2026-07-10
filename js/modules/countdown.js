export default{

render(container,router){

container.innerHTML=`

<div class="countdown-container">

<div
id="count"
class="count-number">

5

</div>

</div>

`;

const count=document.getElementById("count");

let n=5;

const timer=setInterval(()=>{

n--;

if(n>0){

count.innerHTML=n;

count.classList.remove("zoom-in");

void count.offsetWidth;

count.classList.add("zoom-in");

}

else{

clearInterval(timer);

count.innerHTML="💥";

setTimeout(()=>{

router.next();

},1500);

}

},1000);

}

}