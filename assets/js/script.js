console.log("online");
const input = document.getElementById("toInsert");
const toInsertButton = document.getElementById("toInsertButton");

toInsertButton.onclick = function () {
  if (input.value !== "") {
    const newLi = document.createElement("li");
    const newDiv = document.createElement("div");
    newDiv.className = "not-completed";
    newDiv.innerHTML =
      '<i class="fa-regular fa-circle iconNC"></i><i class="fa-solid fa-circle-check iconC"></i> ' +
      input.value +
      ' </div><div><input type="button" class="eraserButton" value="elimina" />';
    input.value = "";
    const newElementPosition = document.querySelector("#toDoList ul");
    newElementPosition.appendChild(newLi);
    const newElementPositionDiv = document.querySelector("#toDoList ul li:last-of-type");
    console.log(newElementPositionDiv);
    newElementPositionDiv.appendChild(newDiv);
  }
};

const notCompleted = document.querySelectorAll(".not-completed");

console.log(notCompleted);

notCompleted.forEach((div) => {
  div.addEventListener("click", function () {
    div.classList.remove("not-completed");
    div.classList.add("completed");
  });
});

const completed = document.getElementsByClassName("completed");
