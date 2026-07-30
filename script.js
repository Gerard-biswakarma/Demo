document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector(".button");
  if (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      alert("Thanks for checking the design!");
    });
  }
});
