function postSignUp(details) {
    let response;
    let users = JSON.parse(localStorage.getItem("users")) || [];
    for (let user of users) {
        if (user.mail === details.mail) {
            response = {
                status: 400,
                responseText: "A user with this name already exists.",
            }
            return response;
        }
    }
    users.push(details);
    response = {
        status: 200,
        responseText: user = {
            mail: details.mail,
            name: details.name
        }
    }
    localStorage.setItem('users', JSON.stringify(users))
    return response;
}
function postLogIn(details) {
    let response;
    let users = JSON.parse(localStorage.getItem("users")) || [];
    for (let user of users) {
        if (user.mail === details.mail && user.password === details.password) {
            response = {
                status: 200,
                responseText:user = {
                    mail: user.mail,
                    name: user.name
                }
            }
            return response;
        }
    }
    response = {
        status: 404,
        responseText: "אינך משתמש קיים, עליך להרשם 👇",
    }
    return response;
}