const questionButton = document.querySelectorAll("button");
const faqAnswer = document.querySelectorAll(".faq-answer");
const iCon = document.querySelectorAll(".icon-container");
const faqItem = document.querySelectorAll(".faq-item");

questionButton.forEach((btn) => {
  btn.addEventListener("click", () => {
    const faqItem = btn.parentElement;
    faqItem.classList.toggle("active");
  });
});
