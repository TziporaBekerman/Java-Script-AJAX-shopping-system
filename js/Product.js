class Product {
    constructor(name, amount) {
        this.allProduct = document.createElement('div');
        this.allProduct.className = 'product-container'
        this.name = name;
        this.amount = amount;
        this.allProduct.innerText = this.amount + " " + this.name;
        this.delete();
        this.upDate();
    }
    delete() {
        this.btnDelete = document.createElement('button');
        this.btnDelete.id = "btnDelete";
        this.btnDelete.innerText = "🗑️ ";
        this.btnDelete.className = 'delete-button';
        this.allProduct.appendChild(this.btnDelete)
        this.btnDelete.onclick = () => {
            createRequestDelete(this.name);
        };
    }
    upDate() {
        this.btnUpdate = document.createElement('button');
        this.btnUpdate.id = "btnUpdate";
        this.btnUpdate.innerText = "✏️";
        this.inputUpdate = document.createElement('input');
        this.inputUpdate.id = "inputUpdate";
        this.allProduct.appendChild(this.btnUpdate)
        this.allProduct.appendChild(this.inputUpdate)
        this.btnUpdate.onclick = () => {
            const amauntToUpdate = this.inputUpdate.value;
            createRequestPut(this.name, amauntToUpdate);//לשנות קריאת פרמטרים
        };
    }

}