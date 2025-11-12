/**
 * 🎯 CLI Employee Management System Using Node.js and Arrays
 *
 * 🧩 Features:
 *  - Add a new employee (name, ID)
 *  - List all employees
 *  - Remove an employee by ID
 *  - Exit the program
 *
 * 🏃‍♂️ Run Instructions:
 *   1. Save this file as employeeManager.js
 *   2. Run in terminal:
 *        node employeeManager.js
 *   3. Follow the on-screen menu
 */

const readline = require("readline");

// Create readline interface for CLI interaction
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let employees = []; // In-memory data storage

// 🧾 Function to show menu options
function showMenu() {
  console.log("\n=== 🧍 Employee Management System ===");
  console.log("1️⃣  Add New Employee");
  console.log("2️⃣  List All Employees");
  console.log("3️⃣  Remove Employee by ID");
  console.log("4️⃣  Exit");
  rl.question("\nChoose an option (1-4): ", handleMenu);
}

// 🧠 Handle user menu input
function handleMenu(choice) {
  switch (choice.trim()) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      removeEmployee();
      break;
    case "4":
      console.log("\n👋 Exiting Employee Management System. Goodbye!");
      rl.close();
      break;
    default:
      console.log("\n❌ Invalid choice! Please choose a valid option.");
      showMenu();
  }
}

// ➕ Add new employee
function addEmployee() {
  rl.question("Enter Employee Name: ", (name) => {
    rl.question("Enter Employee ID: ", (id) => {
      if (!name || !id) {
        console.log("⚠️ Both name and ID are required!");
      } else if (employees.find((emp) => emp.id === id)) {
        console.log("⚠️ Employee with this ID already exists!");
      } else {
        employees.push({ name, id });
        console.log(`✅ Employee added successfully! (${name} - ID: ${id})`);
      }
      showMenu();
    });
  });
}

// 📋 List all employees
function listEmployees() {
  console.log("\n📋 Current Employees:");
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. Name: ${emp.name}, ID: ${emp.id}`);
    });
  }
  showMenu();
}

// ❌ Remove employee by ID
function removeEmployee() {
  rl.question("Enter Employee ID to remove: ", (id) => {
    const index = employees.findIndex((emp) => emp.id === id);
    if (index === -1) {
      console.log("❌ No employee found with this ID!");
    } else {
      const removed = employees.splice(index, 1);
      console.log(`🗑️ Employee removed successfully: ${removed[0].name} (ID: ${id})`);
    }
    showMenu();
  });
}

// 🚀 Start the program
showMenu();
