function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function loadUser() {
    await delay(1000);
    console.log("User Loaded");
    return "User Data";
}

async function loadOrders(user) {
    await delay(2000);
    console.log("Orders Loaded");
    return "Orders Data";
}

async function loadRecommendations() {
    await delay(2000);
    console.log("Recommendations Loaded");
    return "Recommendations Data";
}


async function sequential() {
    console.log("Sequential Started");

    const start = Date.now();

    const user = await loadUser();
    const orders = await loadOrders(user);
    const recommendations = await loadRecommendations();

    const end = Date.now();

    console.log(user, orders, recommendations);
    console.log("Sequential Time:", end - start, "ms");
}



async function parallel() {
    console.log("Parallel Started");

    const start = Date.now();

    const user = await loadUser();

    const [orders, recommendations] = await Promise.all([
        loadOrders(user),
        loadRecommendations()
    ]);

    const end = Date.now();

    console.log(user, orders, recommendations);
    console.log("Parallel Time:", end - start, "ms");
}

async function run() {
    await sequential();
    await parallel();
}

run();