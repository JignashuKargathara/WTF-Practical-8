
<!DOCTYPE html>
<html>
<head>
    <title>Library Book Management System</title>
    <link rel="stylesheet" href="8_sp3.css">
</head>

<body>

<div class="container">

    <h1>Library Book Management System</h1>

    <h2>Book Registration</h2>

    <form id="bookForm">

        <label>Book ID:</label>
        <input type="text" id="bookId" required>

        <label>Book Title:</label>
        <input type="text" id="title" required>

        <label>Author:</label>
        <input type="text" id="author" required>

        <label>Category:</label>
        <input type="text" id="category" required>

        <label>Price:</label>
        <input type="number" id="price" min="0.01" step="0.01" required>

        <label>Quantity:</label>
        <input type="number" id="quantity" min="0" required>

        <button type="submit" id="submitBtn">
            Add Book
        </button>

    </form>

    <h2>Search Books</h2>

    <input type="text" id="search"
    placeholder="Search by Book ID or Title">

    <h2>Book Records</h2>

    <table>
        <thead>
            <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
            </tr>
        </thead>

        <tbody id="bookList"></tbody>
    </table>

</div>

<script type="module" src="8_sp3.js"></script>

</body>
</html>
