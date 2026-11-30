
// Get elements
let form = document.getElementById("studentForm");
let studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

// Display student records
function displayStudents() {

    studentList.innerHTML = "";

    students.forEach((s, index) => {

        let row = document.createElement("tr");

        [s.sid, s.name, s.email, s.mobile, s.course]
        .forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");

        actionCell.innerHTML = `
            <button class="edit" onclick="editStudent(${index})">
                Edit
            </button>

            <button class="delete" onclick="deleteStudent(${index})">
                Delete
            </button>
        `;

        row.appendChild(actionCell);
        studentList.appendChild(row);

    });

    localStorage.setItem("students", JSON.stringify(students));
}

// Add or Update student
form.addEventListener("submit", function(e) {

    e.preventDefault();

    let student = {
        sid: document.getElementById("sid").value.trim(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        course: document.getElementById("course").value.trim()
    };

    // Validation
    if (!/^[a-zA-Z0-9]+$/.test(student.sid)) {
        alert("Enter a valid Student ID!");
        return;
    }

    if (!/^[a-zA-Z ]+$/.test(student.name)) {
        alert("Enter a valid student name!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
        alert("Enter a valid email!");
        return;
    }

    if (!/^[0-9]{10}$/.test(student.mobile)) {
        alert("Enter a valid 10-digit mobile number!");
        return;
    }

    if (student.course == "") {
        alert("Please enter a course!");
        return;
    }

    // Check duplicate ID
    let duplicate = students.some((s, index) =>
        s.sid === student.sid && index !== editIndex
    );

    if (duplicate) {
        alert("Student ID already exists!");
        return;
    }

    // Update operation
    if (editIndex >= 0) {

        students[editIndex] = student;
        editIndex = -1;

        document.getElementById("submitBtn").textContent = "Add Student";

        alert("Student updated successfully!");

    }

    // Create operation
    else {

        students.push(student);

        alert("Student added successfully!");

    }

    form.reset();
    displayStudents();

});

// Edit operation
function editStudent(index) {

    let s = students[index];

    document.getElementById("sid").value = s.sid;
    document.getElementById("name").value = s.name;
    document.getElementById("email").value = s.email;
    document.getElementById("mobile").value = s.mobile;
    document.getElementById("course").value = s.course;

    document.getElementById("sid").readOnly = true;

    editIndex = index;

    document.getElementById("submitBtn").textContent = "Update Student";

}

// Delete operation
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        displayStudents();

        alert("Student deleted successfully!");

    }

}

// Initial display
displayStudents();
