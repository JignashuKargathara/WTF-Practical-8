
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    getDoc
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

// Employee collection
const employeeRef = collection(db, "employees");

let editId = null;

// Display employees
async function displayEmployees() {

    let table = document.getElementById("employeeList");
    table.innerHTML = "";

    try {
        let snapshot = await getDocs(employeeRef);

        snapshot.forEach((record) => {

            let e = record.data();

            let row = table.insertRow();

            [e.id, e.name, e.email, e.department, e.salary]
            .forEach(value => {
                let cell = row.insertCell();
                cell.textContent = value;
            });

            let actionCell = row.insertCell();

            let editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit";
            editBtn.onclick = () => editEmployee(record.id);

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete";
            deleteBtn.onclick = () => deleteEmployee(record.id);

            actionCell.append(editBtn, deleteBtn);

        });

    } catch (error) {
        alert("Error loading employees!");
    }
}

// Add or Update employee
document.getElementById("employeeForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    let employee = {
        id: document.getElementById("eid").value.trim(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    // Validation
    if (!/^[a-zA-Z0-9]+$/.test(employee.id)) {
        alert("Enter a valid Employee ID!");
        return;
    }

    if (!/^[a-zA-Z ]+$/.test(employee.name)) {
        alert("Enter a valid employee name!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) {
        alert("Enter a valid email!");
        return;
    }

    if (employee.department === "" ||
        employee.salary <= 0 ||
        !Number.isFinite(employee.salary)) {
        alert("Enter valid department and salary!");
        return;
    }

    try {

        if (editId === null) {

            // Check duplicate Employee ID
            let existing = await getDoc(doc(db, "employees", employee.id));

            if (existing.exists()) {
                alert("Employee ID already exists!");
                return;
            }

            // CREATE
            await addDoc(employeeRef, employee);

            alert("Employee added successfully!");

        } else {

            // UPDATE
            await updateDoc(doc(db, "employees", editId), employee);

            alert("Employee updated successfully!");

            editId = null;
            document.getElementById("submitBtn").textContent = "Add Employee";
            document.getElementById("eid").readOnly = false;

        }

        document.getElementById("employeeForm").reset();

        displayEmployees();

    } catch (error) {
        alert("Operation failed! Check database connection.");
    }

});

// Edit employee
async function editEmployee(id) {

    let record = await getDoc(doc(db, "employees", id));

    if (record.exists()) {

        let e = record.data();

        document.getElementById("eid").value = e.id;
        document.getElementById("name").value = e.name;
        document.getElementById("email").value = e.email;
        document.getElementById("department").value = e.department;
        document.getElementById("salary").value = e.salary;

        editId = id;

        document.getElementById("eid").readOnly = true;
        document.getElementById("submitBtn").textContent = "Update Employee";

    }
}

// Delete employee
async function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        try {
            await deleteDoc(doc(db, "employees", id));

            alert("Employee deleted successfully!");

            displayEmployees();

        } catch (error) {
            alert("Unable to delete employee!");
        }

    }
}

// Initial display
displayEmployees();
