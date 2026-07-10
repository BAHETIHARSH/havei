import Confetti from "../components/confetti.js";
import Balloons from "../components/balloons.js";

export default{

render(container,router){

container.innerHTML=`

<div class="cake-container">

<h1 class="cake-title">
🎂 Happy Birthday Pallavi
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

		// setTimeout(() => {

		// 	try { alert("🎵 Happy Birthday Pallavi!"); } catch (e) { console.error(e); }

		// }, 1200);

		setTimeout(() => {

			console.log('Cake: calling router.next()');

			try { router.next(); } catch (e) { console.error(e); }

		}, 5000);

	} catch (err) {

		console.error("Error during blow():", err);

		try { router.next(); } catch (e) { console.error(e); }

	}

}

}