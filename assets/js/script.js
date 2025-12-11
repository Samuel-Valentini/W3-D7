console.log("online");
const input = document.getElementById("toInsert");
const toInsertButton = document.getElementById("toInsertButton");

toInsertButton.onclick = function () {
  if (input.value !== "") {
    const newLi = document.createElement("li");
    const newDiv = document.createElement("div");
    newDiv.innerHTML =
      '<i class="fa-regular fa-circle iconNC"></i><i class="fa-solid fa-circle-check iconC"></i> ' +
      input.value +
      ' </div><div><input type="button" class="eraserButton" value="elimina" />';
    input.value = "";
    const newElementPosition = document.querySelector("#toDoList ul");
    newElementPosition.appendChild(newLi);
    const newElementPositionDiv = document.querySelector("#toDoList ul li:last-of-type");
    newElementPositionDiv.appendChild(newDiv);
    newDiv.onclick = function () {
      newDiv.classList.toggle("completed");
    };
    const eraserButton = document.querySelectorAll(".eraserButton");
    console.log(eraserButton);
    eraserButton.forEach((button) => {
      button.onclick = function (event) {
        event.currentTarget.closest("li").remove();
      };
    });
  }
};

const eraser = document.querySelector("#eraser");

eraser.onclick = function () {
  const allLi = document.querySelectorAll("#toDoList li");
  allLi.forEach((li) => li.remove());
};

const voider = document.querySelector("#voider");
const compilator = document.querySelector("#compilator");

voider.onclick = function () {
  const completed = document.querySelectorAll(".completed");
  completed.forEach((div) => {
    div.classList.remove("completed");
  });
};

compilator.onclick = function () {
  const all = document.querySelectorAll("#toDoList li div");
  all.forEach((div) => div.classList.add("completed"));
};
