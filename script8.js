// Form validation
function validateForm() {

    let id = document.getElementById("product_id").value.trim();
    let name = document.getElementById("product_name").value.trim();
    let category = document.getElementById("category").value.trim();
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;

    if (id == "" || name == "" || category == "") {
        alert("Please fill all required fields!");
        return false;
    }

    if (Number(price) <= 0 || price == "") {
        alert("Enter a valid price!");
        return false;
    }

    if (Number(quantity) < 0 || quantity == "" ||
        !Number.isInteger(Number(quantity))) {
        alert("Enter a valid quantity!");
        return false;
    }

    return true;
}

// Delete confirmation
function confirmDelete() {

    return confirm("Are you sure you want to delete this product?");
}