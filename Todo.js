function addCloseButton(listItem) { 
  const closeButton = document.createElement("span"); 
  closeButton.className = "close-btn"; 
  closeButton.innerHTML = "&times;"; 
  listItem.appendChild(closeButton); 
  closeButton.onclick = () => { 
    listItem.remove(); 
  }; 
37 
 
} 
document.querySelectorAll(".todo-item").forEach((item) => { 
  addCloseButton(item); 
}); 
document.getElementById("todoList").addEventListener("click", function (event) { 
  if (event.target.classList.contains("todo-item")) { 
    event.target.classList.toggle("checked"); 
  } 
}); 
function addNewTodo() { 
  const input = document.getElementById("todoInput"); 
  const inputValue = input.value.trim(); 
  if (inputValue === "") { 
    alert("You must write something!"); 
    return; 
  } 
  const newItem = document.createElement("li"); 
  newItem.className = "todo-item"; 
  newItem.textContent = inputValue; 
  addCloseButton(newItem); 
  document.getElementById("todoList").appendChild(newItem); 
  input.value = ""; 
} 
function logout() { 
  localStorage.removeItem("isLoggedIn"); 
window.location.href = "index.html"; 
} 
