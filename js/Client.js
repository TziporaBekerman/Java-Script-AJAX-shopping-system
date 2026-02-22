function createRequestPost() {
    const product = {
        name: document.getElementById('name').value,
        amount: document.getElementById('amount').value,
    }
    if ((!isFull(product.name)) || !isFull(product.amount))
        return;
    const fxml = new FAJAX();
    fxml.onreadystatechange = function () {
        console.log(this.readyState)
        if (this.readyState == 4) {
            const result = this.responseText;
            if (this.status == 200) {
                dispalyProducts(result);
                console.log(result);
            }
            else {
                dispalyError(result)
            }
        }
    }
    fxml.open("POST", `api/ListServer/${getCurrentUser()}`, true);
    fxml.send(JSON.stringify(product));
}

function createRequestDelete(nameOfProduct) {
    console.log('createRequestDelte')
    const fxml = new FAJAX();
    fxml.onreadystatechange = function () {
        console.log(this.readyState)
        if (this.readyState == 4) {
            const result = this.responseText;
            if (this.status == 200) {
                dispalyProducts(result);
                console.log(result);
            }
            else {
                dispalyError(result)
            }
        }
    }
    fxml.open("DELETE", `api/ListServer/${getCurrentUser()}/${nameOfProduct}`, true);
    fxml.send();

}

function createRequestGet() {
    let serchProduct;
    const searchButton = document.getElementById('serchBtn');
    if (searchButton && searchButton.value) {
        serchProduct = searchButton.value;
    }
    else{
        serchProduct=null;
    }
    const fxml = new FAJAX();
    fxml.onreadystatechange = function () {
        if (this.readyState == 4) {
            const result = this.responseText;
            if (this.status == 200) {
                dispalyProducts(result);
                console.log(result);
            }
            else {
                dispalyError(result)
            }
        }
    }
    console.log(serchProduct);
    fxml.open("GET", `api/ListServer/${getCurrentUser()}/${serchProduct}`, true);
    fxml.send();
}

function createRequestPut(productToUpdate, amauntToUpdate) {
    if (!isFull(amauntToUpdate)) {
        return;
    }
    const fxml = new FAJAX();
    fxml.onreadystatechange = function () {
        if (this.readyState == 4) {
            const result = this.responseText;
            if (this.status == 200) {
                dispalyProducts(result);
            }
            else {
                dispalyError(result)
            }
        }
    }
    fxml.open("PUT", `api/ListServer/${getCurrentUser()}/${productToUpdate}`, true);
    fxml.send(amauntToUpdate);
}