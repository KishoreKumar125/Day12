function getData(id, callback) {
    setTimeout(() => {
        if (id > 0) {
            callback(null, {
                id: id,
                name: "Kishore"
            });
        } else {
            callback("Invalid ID", null);
        }
    }, 1000);
}



function getDataPromise(id) {
    return new Promise((resolve, reject) => {
        getData(id, (error, data) => {
            if (error) {
                reject(error);
            } else {
                resolve(data);
            }
        });
    });
}


async function displayData() {
    try {
        console.log("Loading data...");

        const result = await getDataPromise(101);

        console.log("User ID:", result.id);
        console.log("User Name:", result.name);
    } catch (error) {
        console.log("Error:", error);
    } finally {
        console.log("Process completed");
    }
}

displayData();