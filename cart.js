// Get the saved shopping bag
function getBag() {
    return JSON.parse(localStorage.getItem("cozyBag")) || [];
}

// Save the shopping bag
function saveBag(bag) {
    localStorage.setItem("cozyBag", JSON.stringify(bag));
    updateBagCount();
}

// Add a product to the bag
function addToBag(name, image) {

    let bag = getBag();

    let existingProduct = bag.find(item => item.image === image);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        bag.push({
            name: name,
            image: image,
            quantity: 1
        });
    }

    saveBag(bag);

    alert(name + " added to your bag ♡");
}

// Update the bag counter
function updateBagCount() {

    let bag = getBag();

    let count = bag.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    document.querySelectorAll("#bag-count").forEach(element => {
        element.textContent = count;
    });
}

// Update counter when page loads
document.addEventListener("DOMContentLoaded", updateBagCount);