const input = document.querySelector('.slider__input');
const image = document.querySelector('.slider__image');

input.addEventListener("input", _.debounce(onInputChange, 1000, { "leading": true }));

function onInputChange() {
    const value = input.value;
    image.style.width = value * 2 + 'px';
    image.style.height = value * 2 + 'px';
}




const box = document.getElementById("box");
window.addEventListener("mousemove", _.debounce(mouse, 100, { leading: true }));
function mouse(event) {
    box.style.top = event.clientY + "px";
    box.style.left = event.clientX + "px";
}