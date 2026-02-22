function requestListServer(type, url, async, details) {
    let response;
    let currentUser;
    const prefix = "api/ListServer/";
    const contentStartIndex = prefix.length;
    if (url.length < 16) {
        response = {
            status: 400,
            responseText: "אין מספיק פרטים בבקשה",
        };
        return JSON.stringify(response);
    }
    const nextSlashIndex = url.indexOf('/', contentStartIndex);
    if (nextSlashIndex !== -1) {
        currentUser = url.slice(contentStartIndex, nextSlashIndex);
    } else {
        currentUser = url.slice(contentStartIndex);
    }

    switch (type) {
        case 'POST':
            const amount = parseFloat((JSON.parse(details)).amount);
            if (isNaN(amount) || amount <= 0) {
                let response = {
                    status: 400,
                    responseText: "קלט לא תקין",
                }
                return JSON.stringify(response);
            }
            response = postListServer(JSON.parse(details), currentUser);
            break;
        case 'PUT':
            const lastSlashInd = url.lastIndexOf('/');
            const amountToUpdate = parseFloat(details);
            if (isNaN(amountToUpdate) || amountToUpdate <= 0) {
                let response = {
                    status: 400,
                    responseText: "קלט לא תקין",
                }
                return JSON.stringify(response);
            }
            let nameOfProduct = url.substring(lastSlashInd + 1);
            response = putListServer(currentUser, nameOfProduct, amountToUpdate)
            break;

        case 'GET':
            const lastSlashInde = url.lastIndexOf('/');
            let wordAfterLastSlash = url.substring(lastSlashInde + 1);
            if (wordAfterLastSlash !== 'null') {
                response = getByIdListServer(currentUser, wordAfterLastSlash);
            }
            else {
                response = getListServer(currentUser);
            }
            break;

        case 'DELETE':
            const prefix = `api/ListServer/${currentUser}/`;
            const contentAfterPrefix = url.substring(prefix.length);
            if (contentAfterPrefix) {
                let deleteProduct = contentAfterPrefix;
                response = deleteListServer(currentUser, deleteProduct);
            } else {
                response = {
                    status: 400,
                    responseText: "לא נמצא מוצר למחיקה",
                };
                return JSON.stringify(response);
            }
            break;

    }
    console.log(`servsr ${JSON.stringify(response)}`);

    return JSON.stringify(response);
}

