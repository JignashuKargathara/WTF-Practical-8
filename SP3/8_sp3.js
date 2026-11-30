
// Import Firebase
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    getDoc,
    doc,
    setDoc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Book collection
const bookRef = collection(db, "books");

let editId = null;
let books = [];

// Display books
async function displayBooks() {

    let table = document.getElementById("bookList");
    table.innerHTML = "";

    try {
        let snapshot = await getDocs(bookRef);

        books = [];

        snapshot.forEach(record => {
            books.push({
                ...record.data(),
                documentId: record.id
            });
        });

        searchBooks();

    } catch (error) {
        alert("Error loading books!");
    }
}

// Search books
function searchBooks() {

    let search = document.getElementById("search")
        .value.toLowerCase().trim();

    let table = document.getElementById("bookList");
    table.innerHTML = "";

    let filteredBooks = books.filter(b =>
        b.bookId.toLowerCase().includes(search) ||
        b.title.toLowerCase().includes(search)
    );

    filteredBooks.forEach(b => {

        let row = document.createElement("tr");

        [b.bookId, b.title, b.author, b.category,
         b.price, b.quantity].forEach(value => {

            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        let actionCell = document.createElement("td");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editBook(b.documentId);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteBook(b.documentId);

        actionCell.append(editBtn, deleteBtn);
        row.appendChild(actionCell);

        table.appendChild(row);

    });
}

// Search whenever user types
document.getElementById("search")
.addEventListener("input", searchBooks);

// Add or Update book
document.getElementById("bookForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    let book = {
        bookId: document.getElementById("bookId").value.trim(),
        title: document.getElementById("title").value.trim(),
        author: document.getElementById("author").value.trim(),
        category: document.getElementById("category").value.trim(),
        price: Number(document.getElementById("price").value),
        quantity: Number(document.getElementById("quantity").value)
    };

    // Input validation
    if (!/^[a-zA-Z0-9_-]+$/.test(book.bookId)) {
        alert("Enter a valid Book ID!");
        return;
    }

    if (book.title === "" || book.author === "" ||
        book.category === "") {
        alert("Please fill all book details!");
        return;
    }

    if (!Number.isFinite(book.price) || book.price <= 0) {
        alert("Enter a valid book price!");
        return;
    }

    if (!Number.isInteger(book.quantity) || book.quantity < 0) {
        alert("Enter a valid quantity!");
        return;
    }

    try {

        if (editId === null) {

            // Check duplicate Book ID
            let existing = await getDoc(
                doc(db, "books", book.bookId)
            );

            if (existing.exists()) {
                alert("Book ID already exists!");
                return;
            }

            // CREATE
            await setDoc(
                doc(db, "books", book.bookId), book
            );

            alert("Book added successfully!");

        } else {

            // UPDATE
            await updateDoc(
                doc(db, "books", editId), book
            );

            alert("Book updated successfully!");

            editId = null;
            document.getElementById("submitBtn").textContent = "Add Book";
            document.getElementById("bookId").readOnly = false;

        }

        document.getElementById("bookForm").reset();

        displayBooks();

    } catch (error) {
        alert("Operation failed! Check database connection.");
    }

});

// Edit book
async function editBook(id) {

    try {
        let record = await getDoc(doc(db, "books", id));

        if (record.exists()) {

            let b = record.data();

            document.getElementById("bookId").value = b.bookId;
            document.getElementById("title").value = b.title;
            document.getElementById("author").value = b.author;
            document.getElementById("category").value = b.category;
            document.getElementById("price").value = b.price;
            document.getElementById("quantity").value = b.quantity;

            editId = id;

            document.getElementById("bookId").readOnly = true;
            document.getElementById("submitBtn").textContent = "Update Book";
        }

    } catch (error) {
        alert("Unable to edit book!");
    }
}

// Delete book
async function deleteBook(id) {

    if (confirm("Are you sure you want to delete this book?")) {

        try {
            await deleteDoc(doc(db, "books", id));

            alert("Book deleted successfully!");

            displayBooks();

        } catch (error) {
            alert("Unable to delete book!");
        }
    }
}

// Initial display
displayBooks();
