const todo_Form = document.getElementById("form");
const todo_Input = document.getElementById("input");
const todo_List = document.getElementById("list");

todo_Form.addEventListener("submit", function (e) {
  e.preventDefault();
  const taskText = todo_Input.value.trim();

  if (taskText !== "") {
    addTodoItem(taskText);
    todo_Input.value = ""; 
  }
});

function addTodoItem(taskText) {
  const li = document.createElement("li");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;
  
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  
  deleteButton.addEventListener("click", function () {
    todo_List.removeChild(li);
  });

  li.appendChild(taskSpan);
  li.appendChild(deleteButton);
  
  todo_List.appendChild(li);
}
