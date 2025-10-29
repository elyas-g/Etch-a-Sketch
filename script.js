const container = document.querySelector(".container");

function createBox(value) {
  const totalWidth = 800;
  const boxWidth = totalWidth / Math.sqrt(value);
  container.innerHTML = "";
  for (let i = 0; i < value; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    box.style.width = `${boxWidth}px`;
    box.style.height = `${boxWidth}px`;
    container.append(box);
  }
}

container.addEventListener("mouseover", (e) => {
  if (e.target.matches(".box")) {
    e.target.classList.add("hovered");
  }
});

function userValueBox() {
  const noOfBox = prompt("Enter no of squares per side (max 100)");
  const value = parseInt(noOfBox);
  if (!isNaN(value) && value <= 100) {
    createBox(value * value);
  } else {
    alert("Please enter a valid number (max 100)");
  }
}

const addBoxButton = document.getElementById("addBox");
addBoxButton.addEventListener("click", userValueBox);

createBox(256);
