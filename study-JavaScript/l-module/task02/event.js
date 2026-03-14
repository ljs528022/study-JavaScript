const button = document.getElementById("get-todos");

button.addEventListener("click", (e) => {
    todoService.getTodos(todoLayout.showTodos);
});
