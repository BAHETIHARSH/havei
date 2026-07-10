export default class Balloons{

    launch(){

        for(let i=0;i<30;i++){

            const b=document.createElement("div");

            b.className="balloon";

            b.style.left = (10 + Math.random()*80) + "vw";

            b.style.background = `hsl(${Math.random()*360},80%,60%)`;


            const delay = (Math.random()*1.5);
            b.style.animationDelay = delay + "s";
            b.style.pointerEvents = "none";

            document.body.appendChild(b);

            // Remove when animation ends (reliable across delays)
            const onEnd = () => {
                b.remove();
                b.removeEventListener("animationend", onEnd);
            };

            b.addEventListener("animationend", onEnd);

            // Fallback removal in case animationend doesn't fire
            setTimeout(() => {
                if (b.parentNode) b.remove();
            }, (delay + 9) * 1000);

        }

    }

}
