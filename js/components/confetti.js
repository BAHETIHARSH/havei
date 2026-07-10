export default class Confetti{

    launch(){

        for(let i=0;i<200;i++){

            const piece=document.createElement("div");

            piece.className="confetti-piece";

            piece.style.left=Math.random()*100+"vw";

            piece.style.animationDelay=Math.random()*2+"s";

            piece.style.background=
            `hsl(${Math.random()*360},90%,60%)`;

            document.body.appendChild(piece);

            setTimeout(()=>piece.remove(),5000);

        }

    }

}