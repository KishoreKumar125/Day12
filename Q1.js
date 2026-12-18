function wait(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}


console.log("Promise Chain Started");

wait(1000)
    .then(() => {
        console.log("Message 1");
        return wait(1000);
    })
    .then(() => {
        console.log("Message 2");
        return wait(1000);
    })
    .then(() => {
        console.log("Message 3");
    });



async function showMessages() {
    console.log("Async Await Started");

    await wait(1000);
    console.log("Message 1");

    await wait(1000);
    console.log("Message 2");

    await wait(1000);
    console.log("Message 3");
}

showMessages();