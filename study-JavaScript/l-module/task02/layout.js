const todoLayout = (() => {
    const showTodos = (todos) => {
        const tbody = document.querySelector("table tbody");
        let content = ``;

        todos = todos.slice(0, 20);
        todos.forEach((todo) => {
            let color = todo.completed ? "green" : "red";

            content += `
            <tr>
                <td>${todo.id}</td>
                <td>${todo.userId}</td>
                <td class="todo ${color}">${todo.title}</td>
            </tr>
            `;
        });

        tbody.innerHTML = content;
    };

    return { showTodos: showTodos };
})();
