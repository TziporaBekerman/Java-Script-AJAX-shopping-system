function logIn() {
    const user = {
        mail: document.getElementById('mailLogIn').value,
        password: document.getElementById('passwordLogin').value,
    }
    if (!user.mail || !user.password) {
        document.getElementById('messageLogin').textContent = `נא מלאו את השדות הנדרשים!`;
        return;
    }
    if (!/^[^\s@]+@[^\s@]+$/.test(user.mail)) {
        document.getElementById('messageLogin').textContent = 'הזן כתובת מייל תקינה';
        return;
    }
    logInRequest(user)
}

function signUp() {
    const user = {
        name: document.getElementById('nameSighnUp').value,
        mail: document.getElementById('mailSighnUp').value,
        password: document.getElementById('passwordSighnUp').value,
    }
    if (!user.mail || !user.password || !user.name) {
        document.getElementById('messageSignUP').textContent = `נא מלאו את השדות הנדרשים!`;
        return;
    }
    if (!/^[^\s@]+@[^\s@]+$/.test(user.mail)) {
        document.getElementById('messageSignUP').textContent = 'הזן כתובת מייל תקינה';
        return
    }
    signUpRequest(user)
}

function logInRequest(user) {
    try {
        const fxml = new FAJAX();
        fxml.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    localStorage.setItem('currentUser', this.responseText.mail);
                    successfulLogIn(this.responseText)
                }
                else {
                    document.getElementById('messageLogin').textContent = this.responseText;
                }
            }
        }
        fxml.open("POST", `api/UserServer/logIn`, true);
        fxml.send(JSON.stringify(user));
    } catch (error) {
        console.error('An error occurred:', error);
        document.getElementById('messageLogin').textContent = 'אירעה שגיאה במהלך ההתחברות.';
    }
}

function signUpRequest(user) {
    const fxml = new FAJAX();
    fxml.onreadystatechange = function () {
        if (this.readyState == 4) {
            if (this.status == 200) {
                localStorage.setItem('currentUser', this.responseText.mail)
                successfulSignUp(this.responseText)
            }
            else {
                document.getElementById('messageSignUP').textContent = this.responseText;
            }
        }
    }
    fxml.open("POST", `api/UserServer/signUp`, true);
    fxml.send(JSON.stringify(user));
}


function successfulLogIn(responseText) {
    const btnDiv = document.getElementById('btnDiv');
    btnDiv.innerHTML = '';
    nextPage('listDiv', true);
    document.getElementById('enterMessage').textContent = `שלום ${responseText.name}`;
}


function successfulSignUp(responseText) {
    document.getElementById('messageSignUP').textContent = `שלום ${responseText.name}! הרשמתך בוצעה בהצלחה.`;
    const btnDiv = document.getElementById('btnDiv');
    btnDiv.innerHTML = '';
    nextPage('listDiv', true);
}