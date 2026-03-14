const todoService = (() => {
    const getTodos = async (callback) => {
        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/todos"
            );
            const todos = await response.json();

            if (callback) {
                callback(todos);
            }
        } catch (err) {
            console.log(err);
        }
    };

    return { getTodos: getTodos };
})();
