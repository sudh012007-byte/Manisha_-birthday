const btn = document.getElementById("surpriseBtn");

btn.addEventListener("click", () => {

const music = document.getElementById("bgmusic");
music.play();

const letter = `❤️ My Dearest Manisha Babe ❤️

Happy Birthday, My Love! 🎂

Tum meri zindagi ki sabse khoobsurat khushi ho.
Tumhari muskaan meri har subah ko roshan kar deti hai.
Jab tum saath hoti ho to har din ek celebration lagta hai.
Main shayad har baar apne jazbaat shabdon mein na bata paun,
lekin dil se main tumse bahut zyada pyaar karta hoon.
Main hamesha tumhari izzat, khushi aur sapno ka saath dunga.
Meri dua hai ki tum hamesha muskuraati raho.
Tum meri favourite person ho aur hamesha rahogi.
Thank you meri life mein aane ke liye.
Happy Birthday once again, meri jaan. ❤️

Forever Yours,
❤️ Rudra P Singh ❤️`;

alert(letter);

for(let i = 0; i < 120; i++) {

let heart = document.createElement("div");

heart.innerHTML = "❤️";

heart.className = "heart";

heart.style.left = Math.random() * 100 + "vw";

heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

heart.style.fontSize = (Math.random() * 20 + 18) + "px";

document.body.appendChild(heart);

setTimeout(() => {
heart.remove();
}, 7000);

}

});
const giftBox = document.getElementById("giftBox");

giftBox.addEventListener("click", () => {

document.getElementById("giftScreen").style.display = "none";

document.getElementById("bgmusic").play();

alert("❤️ Welcome Manisha Babe ❤️\n\nHappy Birthday My Love 🎂");
});