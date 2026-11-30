
<!DOCTYPE html>
<html>
<head>
    <title>Employee Management System</title>
    <link rel="stylesheet" href="8_sp2.css">
</head>

<body>

<div class="container">

    <h1>Employee Management System</h1>

    <h2>Employee Registration</h2>

    <form id="employeeForm">

        <label>Employee ID:</label>
        <input type="text" id="eid" required>

        <label>Employee Name:</label>
        <input type="text" id="name" required>

        <label>Email:</label>
        <input type="email" id="email" required>

        <label>Department:</label>
        <input type="text" id="department" required>

        <label>Salary:</label>
        <input type="number" id="salary" min="1" required>

        <button type="submit" id="submitBtn">
            Add Employee
        </button>

    </form>

    <h2>Employee Records</h2>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
            </tr>
        </thead>

        <tbody id="employeeList"></tbody>
    </table>

</div>

<script type="module" src="8_sp2.js"></script>

</body>
</html>
