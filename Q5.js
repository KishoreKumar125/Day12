async function getPosts() {

    try {
        console.log("Loading posts...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        const posts = await response.json();

        console.log("Five Post Titles:");

        posts.forEach((post, index) => {
            console.log(`${index + 1}. ${post.title}`);
        });

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        console.log("Fetch process completed");
    }
}

getPosts();