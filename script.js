"use strict";
const readMoreBtns = document.querySelectorAll(".btn-more");
const testimonies = document.querySelectorAll(".testimony");

let showFullText = false;

readMoreBtns.forEach((btn) => {
  const paragraph = btn.previousElementSibling;

  const fullText = paragraph.textContent;
  const slicedText =
    paragraph.textContent.split(" ").slice(0, 30).join(" ") + "...";

  // console.log(slicedText);
  // console.log(paragraph.textContent);
  paragraph.textContent = slicedText;

  btn.addEventListener("click", () => {
    if (showFullText === false) {
      paragraph.textContent = fullText;
      btn.textContent = "Show Less";
      showFullText = true;
    } else {
      paragraph.textContent = slicedText;
      showFullText = false;
      btn.textContent = "Show More";
    }
  });
});

document.querySelector(".get").addEventListener("click", () => {
  document
    .querySelectorAll(".form input")
    .forEach((el) => console.log((el.value = "")));
  // alert("Click");
});
