var inputBox = document.getElementById("input-Box")
var listContainer = document.getElementById("list-container")

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!")

    } else {
        let li = document.createElement("li")
        li.innerHTML = inputBox.value
        listContainer.appendChild(li);
    }
    inputBox.value = "";

}



var input = document.getElementById("input");

function addTodo() {
  var ul = document.getElementById("output");
  var li = document.createElement("li");
  var counter = ul.childElementCount;

  li.innerHTML = "<div class='outputLi'>" + input.value + "<button onclick='deleteTodo(" + counter + ")'>Delete</button></div>"
  li.setAttribute("id", counter)
  ul.appendChild(li)
  input.value = ""
}

function deleteTodo(id) {
  var li = document.getElementById(id)
  li.remove();
}