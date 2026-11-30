<?php
// Database connection
$conn = new PDO("mysql:host=localhost", "root", "");
$conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Create database and table
$conn->exec("CREATE DATABASE IF NOT EXISTS techmart");
$conn->exec("USE techmart");

$conn->exec("CREATE TABLE IF NOT EXISTS products (
    product_id VARCHAR(20) PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    description TEXT
)");

$message = "";

// CRUD Operations
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $action = $_POST["action"];

    // Input sanitization
    $id = trim($_POST["product_id"]);
    $name = trim(strip_tags($_POST["product_name"]));
    $category = trim(strip_tags($_POST["category"]));
    $price = $_POST["price"];
    $quantity = $_POST["quantity"];
    $description = trim(strip_tags($_POST["description"]));

    // Server-side validation
    if ($action != "delete" &&
        ($id == "" || $name == "" || $category == "" ||
        !preg_match("/^[a-zA-Z0-9_-]+$/", $id) ||
        !is_numeric($price) || $price <= 0 ||
        filter_var($quantity, FILTER_VALIDATE_INT) === false ||
        $quantity < 0)) {

        $message = "Invalid input! Please enter correct details.";

    } else {

        try {
            if ($action == "create") {

                $stmt = $conn->prepare(
                    "INSERT INTO products VALUES (?, ?, ?, ?, ?, ?)"
                );

                $stmt->execute([
                    $id, $name, $category, $price, $quantity, $description
                ]);

                $message = "Product added successfully!";

            } elseif ($action == "update") {

                $stmt = $conn->prepare(
                    "UPDATE products SET product_name=?, category=?,
                    price=?, quantity=?, description=? WHERE product_id=?"
                );

                $stmt->execute([
                    $name, $category, $price, $quantity, $description, $id
                ]);

                $message = $stmt->rowCount() > 0
                    ? "Product updated successfully!"
                    : "No changes made or product not found.";

            } elseif ($action == "delete") {

                $stmt = $conn->prepare(
                    "DELETE FROM products WHERE product_id=?"
                );

                $stmt->execute([$id]);

                $message = $stmt->rowCount() > 0
                    ? "Product deleted successfully!"
                    : "Product not found.";
            }

        } catch (PDOException $e) {
            $message = "Database error! Check product ID or database connection.";
        }
    }
}

// Fetch product for editing
$edit = null;

if (isset($_GET["edit"])) {
    $stmt = $conn->prepare(
        "SELECT * FROM products WHERE product_id=?"
    );
    $stmt->execute([$_GET["edit"]]);
    $edit = $stmt->fetch(PDO::FETCH_ASSOC);
}

// Read all products
$products = $conn->query(
    "SELECT * FROM products ORDER BY product_id"
)->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html>
<head>
    <title>TechMart Product Management</title>
    <link rel="stylesheet" href="style8.css">
    <script src="script8.js" defer></script>
</head>

<body>

<div class="container">

    <h1>TechMart Electronics</h1>
    <h2>Product Management System</h2>

    <p class="message">
        <?php echo htmlspecialchars($message); ?>
    </p>

    <!-- Product Entry Form -->
    <h3><?php echo $edit ? "Update Product" : "Add New Product"; ?></h3>

    <form method="POST" onsubmit="return validateForm()">

        <input type="hidden" name="action"
        value="<?php echo $edit ? 'update' : 'create'; ?>">

        <label>Product ID:</label>
        <input type="text" name="product_id" id="product_id"
        value="<?php echo htmlspecialchars($edit['product_id'] ?? ''); ?>"
        <?php echo $edit ? 'readonly' : ''; ?> required>

        <label>Product Name:</label>
        <input type="text" name="product_name" id="product_name"
        value="<?php echo htmlspecialchars($edit['product_name'] ?? ''); ?>"
        required>

        <label>Category:</label>
        <input type="text" name="category" id="category"
        value="<?php echo htmlspecialchars($edit['category'] ?? ''); ?>"
        required>

        <label>Price:</label>
        <input type="number" name="price" id="price"
        step="0.01" min="0.01"
        value="<?php echo htmlspecialchars($edit['price'] ?? ''); ?>"
        required>

        <label>Quantity:</label>
        <input type="number" name="quantity" id="quantity"
        min="0"
        value="<?php echo htmlspecialchars($edit['quantity'] ?? ''); ?>"
        required>

        <label>Description:</label>
        <textarea name="description" id="description"><?php
        echo htmlspecialchars($edit['description'] ?? '');
        ?></textarea>

        <button type="submit">
            <?php echo $edit ? "Update Product" : "Add Product"; ?>
        </button>

        <?php if ($edit): ?>
            <a href="index.php" class="cancel">Cancel Edit</a>
        <?php endif; ?>

    </form>

    <!-- Display Products -->
    <h3>Product Inventory</h3>

    <table>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Description</th>
            <th>Actions</th>
        </tr>

        <?php foreach ($products as $p): ?>
        <tr>
            <td><?php echo htmlspecialchars($p['product_id']); ?></td>
            <td><?php echo htmlspecialchars($p['product_name']); ?></td>
            <td><?php echo htmlspecialchars($p['category']); ?></td>
            <td><?php echo htmlspecialchars($p['price']); ?></td>
            <td><?php echo htmlspecialchars($p['quantity']); ?></td>
            <td><?php echo htmlspecialchars($p['description']); ?></td>

            <td>
                <a href="index.php?edit=<?php echo urlencode($p['product_id']); ?>">
                    Edit
                </a>

                <form method="POST" class="delete-form"
                onsubmit="return confirmDelete()">

                    <input type="hidden" name="action" value="delete">

                    <input type="hidden" name="product_id"
                    value="<?php echo htmlspecialchars($p['product_id']); ?>">

                    <button type="submit" class="delete">
                        Delete
                    </button>

                </form>
            </td>
        </tr>
        <?php endforeach; ?>

    </table>

</div>

</body>
</html>