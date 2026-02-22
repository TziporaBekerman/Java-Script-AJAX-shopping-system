function network(type, url, async, details, callback) {
    let response;
    let param = 0;
    const randNum = Math.floor(Math.random() * 10) + 1;
    if (randNum <= param * 10) 
    {
        return;
    }
    if (url.startsWith('api/ListServer')) {
        response = requestListServer(type, url, async, details);
    } else if (url.startsWith('api/UserServer')) {
        response = requestUserServer(type, url, async, details);
    } else {
        response = {
            status: 404,
            responseText: "הסרבר אינו קיים",
        };
        callback(JSON.stringify(response));
        return;
    }
    console.log(`nw ${response}`);
    setTimeout(() => {
        callback(response);
    }, 1000); 
}
