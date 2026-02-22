function requestUserServer(type, url, async, details) {
    let response;
    let logInOrSignUp;
    const dividedArray = url.split("api/UserServer/");
    if (dividedArray[1]) {
        logInOrSignUp = dividedArray[1];
    }
    else {
        response = {
            status: 400,
            responseText: "There is no reference to the desired function.",
        };
        return JSON.stringify(response);
    }
    if (logInOrSignUp === 'logIn') {
        response = postLogIn(JSON.parse(details))
    }
    else if (logInOrSignUp === 'signUp') {
        response = postSignUp(JSON.parse(details))
    }
    else {
        response = {
            status: 400,
            responseText: "There is a reference to an incorrect function."
        };
    }
    return JSON.stringify(response);
}

