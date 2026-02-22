
function changeDisplayOfAdd(state) {
    if (state)
        document.getElementById('detailsOfProduct').style.display = 'inline';
    else {
        document.getElementById('detailsOfProduct').style.display = 'none';
    }
}

function getCurrentUser() {
    return localStorage.getItem('currentUser');
}
function setCurrentUser(setUser) {
    localStorage.setItem('currentUser', setUser)
}

function dispalyError(result) {
    const errorDiv = document.getElementById('errorDiv');
    errorDiv.textContent = result; 
    setTimeout(() => {
        errorDiv.textContent = ''; 
    }, 5000);
}

function dispalyProducts(result) {
    const list = document.getElementById('list');
    list.innerHTML = '';
    result.forEach(product => {
        let addProduct = new Product(product.name, product.amount)
        let listItem = document.createElement('li');
        listItem.appendChild(addProduct.allProduct);
        list.appendChild(listItem);
    });
}

function isFull(chekIsFull) {
    if (chekIsFull === "") {
        dispalyError('נא מלאו את השדות הנדרשים!')
        return false;
    }
    else {
        return true;
    }
}