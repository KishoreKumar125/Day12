async function fetchWithTimeout(url, ms) {

    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, ms);

    try {

        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error("Fetch failed");
        }

        return await response.json();

    } catch (error) {

        if (error.name === "AbortError") {
            throw new Error("Request timed out!");
        }

        throw error;

    } finally {
        clearTimeout(timer);
    }
}

async function run() {

    try {

        console.log("Fetching data...");

        const data = await fetchWithTimeout(
            "https://jsonplaceholder.typicode.com/posts",
            1
        );

        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

run();