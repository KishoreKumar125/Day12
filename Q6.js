function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function retry(fn, times, delayMs) {

    for (let attempt = 1; attempt <= times; attempt++) {

        try {
            return await fn();

        } catch (error) {

            console.log("Attempt", attempt, "Failed");

            if (attempt === times) {
                throw error;
            }

            await wait(delayMs);

            delayMs = delayMs * 2;
        }
    }
}

let count = 0;

async function testFunction() {

    count++;

    if (count < 3) {
        throw new Error("Temporary Error");
    }

    return "Success on third try!";
}

async function run() {

    try {
        const result = await retry(testFunction, 3, 1000);
        console.log(result);

    } catch (error) {
        console.log("Final Error:", error.message);
    }
}

run();