function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function runWithLimit(tasks, limit) {

    const results = new Array(tasks.length);

    let nextIndex = 0;

    async function worker() {

        while (nextIndex < tasks.length) {

            const currentIndex = nextIndex++;

            try {
                results[currentIndex] =
                    await tasks[currentIndex]();

            } catch (error) {
                results[currentIndex] = error.message;
            }
        }
    }

    const workers = [];

    for (let i = 0; i < limit; i++) {
        workers.push(worker());
    }

    await Promise.all(workers);

    return results;
}

// Create tasks

const tasks = [
    async () => {
        await delay(1000);
        return "Task 1 Completed";
    },

    async () => {
        await delay(2000);
        return "Task 2 Completed";
    },

    async () => {
        await delay(1500);
        return "Task 3 Completed";
    },

    async () => {
        await delay(1000);
        return "Task 4 Completed";
    },

    async () => {
        await delay(500);
        return "Task 5 Completed";
    }
];

async function run() {

    console.log("Tasks Started");

    const results = await runWithLimit(tasks, 2);

    console.log("All Tasks Completed");

    results.forEach(result => {
        console.log(result);
    });
}

run();