const postService = (() => {
    const getPosts = async (page, callback) => {
        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );
            const posts = await response.json();

            if (callback) {
                callback(page, posts);
            }
        } catch (err) {
            console.log(err);
        }
    };

    return {
        getPosts: getPosts,
    };
})();
