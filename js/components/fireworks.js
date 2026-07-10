export default class Fireworks{

launch(){

for(let i=0;i<40;i++){

const p=document.createElement("div");

p.className="confetti-piece";

p.style.left=50+"vw";

p.style.top=50+"vh";

p.style.background=
`hsl(${Math.random()*360},90%,60%)`;

p.style.width="8px";

p.style.height="8px";

p.style.position="fixed";

const x=(Math.random()-.5)*900;

const y=(Math.random()-.5)*900;

p.animate([

{
transform:"translate(0,0)",
opacity:1
},

{
transform:`translate(${x}px,${y}px)`,
opacity:0
}

],{

duration:1800

});

document.body.appendChild(p);

setTimeout(()=>p.remove(),2000);

}

}

}