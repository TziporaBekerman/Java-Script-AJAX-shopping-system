function postListServer(details, currentUser) {
    let usersStorage = JSON.parse(localStorage.getItem("usersStorage")) || {};
    if (!usersStorage[currentUser]) {
        usersStorage[currentUser] = [];
    }
    const sameProduct = usersStorage[currentUser].filter(product => product.name === details.name);
    if (sameProduct.length > 0) {
        console.log("המערך אינו ריק");
        let response = {
            status: 404,
            responseText: "כבר קיים",
        }
        return response;
    } else {
        usersStorage[currentUser].push(details);
        localStorage.setItem("usersStorage", JSON.stringify(usersStorage));
        let response = {
            status: 200,
            responseText: usersStorage[currentUser],
        }
        return response;
    }
}


function deleteListServer(currentUser, deleteProduct) {
    let usersStorage = JSON.parse(localStorage.getItem("usersStorage"))
    let temp = usersStorage[currentUser].filter(product => product.name !== deleteProduct);
    if (usersStorage[currentUser].length === temp.length) {
        let response = {
            status: 404,
            responseText: "פריט למחיקה אינו קיים",
        }
        return response;
    }
    usersStorage[currentUser] = temp;
    localStorage.setItem("usersStorage", JSON.stringify(usersStorage));
    let response = {
        status: 200,
        responseText: usersStorage[currentUser],
    }
    console.log(`db ${JSON.stringify(response)}`);
    return response;
}

function getByIdListServer(currentUser, serchProduct) {
    let usersStorage = JSON.parse(localStorage.getItem("usersStorage")) || false;//לשנות אחרי הרשמה
    if ((!usersStorage) || (!usersStorage[currentUser])) {
        let response = {
            status: 404,
            responseText: "הפריט שחיפשת אינו קיים",
        }
        return response
    }
    const getProduct = usersStorage[currentUser].filter(product => product.name === serchProduct);
    if (getProduct.length === 0) {
        let response = {
            status: 404,
            responseText: "הפריט שחיפשת אינו קיים",
        }
        return response
    }

    let response = {
        status: 200,
        responseText: getProduct,
    }
    return response;

}
function getListServer(currentUser) {

    let usersStorage = JSON.parse(localStorage.getItem("usersStorage")) || false;//לשנות אחרי הרשמה
    if ((!usersStorage) || (!usersStorage[currentUser])) {
        let response = {
            status: 404,
            responseText: "עדיין אין פריטים להצגה",
        }
        return response
    }
    const getProducts = usersStorage[currentUser];
    console.log(getProducts);
    let response = {
        status: 200,
        responseText: getProducts,
    }
    return response;
}

function putListServer(currentUser, nameOfProduct, amountToUpdate) {
    let usersStorage = JSON.parse(localStorage.getItem("usersStorage")) || false;//לשנות אחרי הרשמה
    if ((!usersStorage) || (!usersStorage[currentUser])) {
        let response = {
            status: 404,
            responseText: "עדיין אין פריטים לעדכון",
        }
        return response
    }
    for (let product of usersStorage[currentUser]) {
        if (product.name === nameOfProduct) {
            if (product.amount == amountToUpdate) {
                let response = {
                    status: 400,
                    responseText: 'הכמות זהה לכמות לפני העדכון',
                }
                return response;
            }
            else {
                product.amount = amountToUpdate
                localStorage.setItem("usersStorage", JSON.stringify(usersStorage));
                let response = {
                    status: 200,
                    responseText: usersStorage[currentUser],
                }
                return response;
            }
        }
    }
    let response = {
        status: 400,
        responseText: 'לא נמצא פריט לעדכון',

    }
    return response;
}






