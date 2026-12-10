let count = 0;

function myFunction() {
  const texts = [
    "Welcome to Albert's profile page.",
    "Gym, night drives, and tambay with friends.",
    "BSIT student at Asia Pacific College."
  ];

  count = count + 1;
  if (count === texts.length) {
    count = 0;
  }

  document.getElementById("demo").innerHTML = texts[count];
}

function openImage(imgSrc) {
  document.getElementById("preview-img").src = imgSrc;
  document.getElementById("overlay").classList.add("show");
}

function closeImage() {
  document.getElementById("overlay").classList.remove("show");
}
