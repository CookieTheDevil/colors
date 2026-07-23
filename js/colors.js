document.querySelectorAll(".color-box").forEach((button) => {
  button.style.backgroundColor = button.dataset.color;
});

const colorGrid = document.getElementById('color-grid');
const mainObject = document.getElementById('main-object');

colorGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.color-box');
  
  if (!button) return; // Exit if the clicked element is not a color box

  mainObject.style.backgroundColor = button.dataset.color;
});