import CONFIG from "../config.js";
import Confetti from "../components/confetti.js";
import Balloons from "../components/balloons.js";

export default{

playSound(soundSrc){

	const player=document.getElementById("effectPlayer");

	if(!player)return;

	player.preload="auto";
	player.pause();
	player.currentTime=0;
	player.src=soundSrc;
	player.volume=CONFIG.music.volume;
	player.load();
	player.play().catch(err=>{

		console.warn("Audio play failed:", err);

	});

},

render(container,router){

container.innerHTML=`

<div class="cake-container">

<h1 class="cake-title">
🎂 Happy Birthday 
</h1>

<div class="cake">

<div class="layer layer1"></div>
<div class="layer layer2"></div>
<div class="layer layer3"></div>

<div class="candle">

<div class="flame" id="flame"></div>

<div class="smoke" id="smoke"></div>

</div>

</div>

<div class="cake-actions">

<button
class="btn"
id="blow">

💨 Blow Candle

</button>

</div>

</div>

`;

		this.playSound(CONFIG.music.birthday);

		const blowBtn = container.querySelector("#blow");

		if (blowBtn) {

			blowBtn.onclick = () => {

				try {

					console.log('Cake: blow triggered');

					this.blow(router);

				} catch (err) {

					console.error("Cake blow error:", err);

					try { router.next(); } catch (e) { console.error(e); }

				}

			};

		}

},

blow(router){

	try {

		console.log('Cake: blow() start');

		const flame = document.getElementById("flame");

		const smoke = document.getElementById("smoke");

		if (flame) flame.style.display = "none";

		if (smoke) smoke.classList.add("show");

		try { new Confetti().launch(); } catch (e) { console.error(e); }

		try { new Balloons().launch(); } catch (e) { console.error(e); }

		setTimeout(() => {

			const player=document.getElementById("effectPlayer");
			if(player){
				player.pause();
				player.currentTime=0;
			}

			console.log('Cake: calling router.next()');

			try { router.next(); } catch (e) { console.error(e); }

		}, 5000);

	} catch (err) {

		console.error("Error during blow():", err);

		try { router.next(); } catch (e) { console.error(e); }

	}

}

}