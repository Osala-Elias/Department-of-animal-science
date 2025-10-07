const text = `Welcome to the Department of Animal Science.
We are dedicated to excellence in teaching, research, and innovation.
Our mission is to nurture future scientists and leaders in animal health,
welfare, and sustainable agriculture.`;

let i = 0;
let isDeleting = false;
const speed = 50;    // typing speed
const delay = 2000;  // pause before deleting
const typingText = document.querySelector(".typing-text");

function typeLoop() {
  if (!isDeleting) {
    typingText.textContent = text.substring(0, i + 1);
    i++;
    if (i === text.length) {
      isDeleting = true;
      setTimeout(typeLoop, delay);
      return;
    }
  } else {
    typingText.textContent = text.substring(0, i - 1);
    i--;
    if (i === 0) {
      isDeleting = false;
    }
  }
  setTimeout(typeLoop, isDeleting ? speed / 2 : speed);
}

window.onload = typeLoop;
