let students = [];
let idCounter = 1;

while (true) {
  let choice = prompt(
    "Student Management System\n" +
    "1. Create Student\n" +
    "2. Read All Students\n" +
    "3. Filter Scholarship Candidates\n" +
    "4. Update Student Profile\n" +
    "5. Delete Record\n" +
    "6. Compliance Verification\n" +
    "7. Academic Statistics\n" +
    "8. Data Normalization\n" +
    "9. Exit\n" +
    "Enter your choice:"
  );

  if (choice === null) break; // Cancel

  switch (choice) {
    case "1": {
      let name = prompt("Enter student name:");
      if (name === null) break;

      let age = prompt("Enter age:");
      if (age === null) break;
      age = Number(age);
      if (isNaN(age) || age <= 0) {
        alert("Invalid age. Must be a positive number.");
        break;
      }

      let gpa = prompt("Enter GPA:");
      if (gpa === null) break;
      gpa = Number(gpa);
      if (isNaN(gpa) || gpa < 0 || gpa > 10) {
        alert("Invalid GPA. Must be a number between 0 and 10.");
        break;
      }

      let status = prompt("Enter status (active/inactive):");
      if (status === null) break;
      status = status.toLowerCase();
      if (status !== "active" && status !== "inactive") {
        alert('Status must be "active" or "inactive".');
        break;
      }

      let student = {
        id: idCounter++,
        name: name,
        age: age,
        gpa: gpa,
        status: status
      };
      students.push(student);
      alert("Student created successfully.");
      break;
    }

    case "2": {
      if (students.length === 0) {
        alert("No students to display.");
      } else {
        console.table(students);
        alert("Student list printed to console (F12).");
      }
      break;
    }

    case "3": {
      let candidates = students.filter(s => s.gpa > 8.0);
      if (candidates.length === 0) {
        alert("No scholarship candidates found (GPA > 8.0).");
      } else {
        console.table(candidates);
        alert("Scholarship candidates printed to console.");
      }
      break;
    }

    case "4": {
      let id = prompt("Enter student ID to update:");
      if (id === null) break;
      id = Number(id);
      if (isNaN(id)) {
        alert("Invalid ID.");
        break;
      }

      let student = students.find(s => s.id === id);
      if (!student) {
        alert("Student not found.");
        break;
      }

      let newName = prompt("Enter new name (leave empty to keep current):");
      if (newName === null) break;
      if (newName.trim() !== "") {
        student.name = newName;
      }

      let newGpa = prompt("Enter new GPA (leave empty to keep current):");
      if (newGpa === null) break;
      if (newGpa.trim() !== "") {
        newGpa = Number(newGpa);
        if (!isNaN(newGpa) && newGpa >= 0 && newGpa <= 10) {
          student.gpa = newGpa;
        } else {
          alert("Invalid GPA. Update cancelled for GPA.");
        }
      }

      alert("Student updated.");
      break;
    }

    case "5": {
      let id = prompt("Enter student ID to delete:");
      if (id === null) break;
      id = Number(id);
      if (isNaN(id)) {
        alert("Invalid ID.");
        break;
      }

      let index = students.findIndex(s => s.id === id);
      if (index === -1) {
        alert("Student not found.");
        break;
      }

      students.splice(index, 1);
      alert("Student deleted.");
      break;
    }

    case "6": {
      let hasMinor = students.some(s => s.age < 18);
      let allActive = students.length > 0 && students.every(s => s.status === "active");

      let msg = `At least one student under 18: ${hasMinor}\n`;
      msg += `All students active: ${allActive}`;
      alert(msg);
      break;
    }

    case "7": {
      if (students.length === 0) {
        alert("No students to calculate average.");
        break;
      }
      let totalGpa = students.reduce((sum, s) => sum + s.gpa, 0);
      let average = totalGpa / students.length;
      alert(`Average GPA: ${average.toFixed(2)}`);
      break;
    }

    case "8": {
      if (students.length === 0) {
        alert("No students to normalize.");
        break;
      }
      let normalized = students.map(s => ({
        ...s,
        name: s.name.toUpperCase()
      }));
      console.table(normalized);
      alert("Normalized student list (names in UPPERCASE) printed to console.");
      break;
    }

    case "9": {
      alert("Goodbye!");
      break;
    }

    default:
      alert("Invalid choice. Please enter a number from 1 to 9.");
  }

  if (choice === "9") break;
}