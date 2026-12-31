const path = document.querySelector("path");
const pathLength = path.getTotalLength();
const targets = document.querySelectorAll(".scroll");
const lineContainer = document.querySelector(".line-container");
const outro = document.querySelector("#section-outro");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (reducedMotion) {
  const video = document.querySelector("video");
  video.autoplay = false;
  video.pause();
} else {
  path.style.strokeDasharray = pathLength + " " + pathLength;
  path.style.strokeDashoffset = pathLength;
}

function update() {
  const scrollable =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrollPercentage = scrollable > 0 ? window.scrollY / scrollable : 0;

  if (!reducedMotion) {
    path.style.strokeDashoffset = pathLength - pathLength * scrollPercentage;

    //for small screen : reduce the rate
    const factor = document.documentElement.clientWidth < 800 ? 0.5 : 1;

    targets.forEach((target) => {
      const { direction, rate, ratex, rateu } = target.dataset;
      const scroll = window.scrollY * factor;

      target.style.transform =
        direction === "vertical"
          ? "translate3d(0px," + scroll * rate + "px, 0px)"
          : "translate3d(" +
            window.scrollY * ratex +
            "px, " +
            window.scrollY * rateu +
            "px, 0px)";
    });
  }

  //Fade out for path
  const atEnd = scrollPercentage >= 1;
  lineContainer.classList.toggle("fade-out", atEnd);
  outro.style.opacity = atEnd ? 1 : 0;
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    update();
  });
});
update();

setTimeout(() => {
  document.querySelector(".svg-title").style.opacity = 0;
}, 3000);

setTimeout(() => {
  document.querySelector(".svg-title").style.background = "#ffffff00";
  document.querySelector(".svg-title").style.opacity = 1;
}, 6000);

