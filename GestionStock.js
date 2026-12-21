let inventory = [];

function findProductIndex(prodName) {
    let result = -1;
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i].name === prodName.toLowerCase()) {
            result = i;
            break;
        };
    };
    return result
};

function addProduct(prod) {
    let alreadyProd = false;
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i].name === prod.name.toLowerCase()) {
            inventory[i].quantity += prod.quantity;
            console.log(`${prod.name.toLowerCase()} quantity updated`);
            alreadyProd = true;
            break
        };
    };
    if (alreadyProd === false) {
        let product = {};
        product.name = prod.name.toLowerCase();
        product.quantity = prod.quantity;
        inventory.push(product);
        console.log(`${prod.name.toLowerCase()} added to inventory`);
    };
};

function removeProduct(prodName, prodQuantity) {
    let index = findProductIndex(prodName.toLowerCase());
    if (index === -1) {
        console.log(`${prodName.toLowerCase()} not found`);
    } else {
        let quantRest = inventory[index].quantity - prodQuantity;
        if (quantRest < 0) {
            console.log(`Not enough ${prodName.toLowerCase()} available, remaining pieces: ${inventory[index].quantity}`);
        } else {
            inventory[index].quantity = quantRest;
            console.log(`Remaining ${prodName.toLowerCase()} pieces: ${inventory[index].quantity}`);
            if (quantRest === 0) {
                inventory.splice(index, 1);
            };
        };
    };
};