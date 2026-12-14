let cnt = 0;

const btn = document.querySelector("#clc-btn");
const mnsbtn = document.querySelector("#minus-btn");
const resetbtn = document.querySelector("#reset-btn");
const lbl = document.querySelector("#label");

const scmBtn = document.querySelector("#scm-btn");
const screamerImg = document.querySelector("#image");
const screamerSound = document.querySelector("#ssd");

if (lbl) {
    lbl.textContent = cnt;
}

if (btn) {
    btn.addEventListener("click", function () {
        cnt += 1;
        lbl.textContent = cnt.toString();
    });
}

if (mnsbtn) {
    mnsbtn.addEventListener("click", function () {
        cnt -= 1;
        lbl.textContent = cnt.toString();
    });
}

if (resetbtn) {
    resetbtn.addEventListener("click", function () {
        cnt = 0;
        lbl.textContent = cnt.toString();
    });
}

if (scmBtn && screamerImg && screamerSound) {
    scmBtn.addEventListener("click", function () {
        document.documentElement.requestFullscreen();
        screamerImg.style.display = "block";
        screamerSound.currentTime = 0;
        screamerSound.play();
    });
}