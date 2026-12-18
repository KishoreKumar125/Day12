function service(name, time, shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(name + " Failed");
            } else {
                resolve(name + " Success");
            }
        }, time);
    });
}

async function runServices() {

    const results = await Promise.allSettled([
        service("Service 1", 1000, false),
        service("Service 2", 1500, true),
        service("Service 3", 2000, false),
        service("Service 4", 2500, true)
    ]);

    results.forEach((result, index) => {

        const name = "Service " + (index + 1);

        if (result.status === "fulfilled") {
            console.log(
                name,
                "Status:",
                result.status,
                "Value:",
                result.value
            );
        } else {
            console.log(
                name,
                "Status:",
                result.status,
                "Reason:",
                result.reason
            );
        }
    });
}

runServices();