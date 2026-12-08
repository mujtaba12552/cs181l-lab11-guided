// ==================================
// 1. FIND HTML ELEMENTS
// ==================================
 
const studentNameInput = document.getElementById("studentName");
 
const marksInput = document.getElementById("marks");
 
const calculateButton = document.getElementById("calculateButton");
 
const clearButton = document.getElementById("clearButton");
 
const message = document.getElementById("message");
 
const resultCard = document.getElementById("resultCard");
 
const displayName = document.getElementById("displayName");
 
const displayMarks = document.getElementById("displayMarks");
 
const displayGrade = document.getElementById("displayGrade");
 
const displayStatus = document.getElementById("displayStatus");
 
 
// ==================================
// 2. CREATE A FUNCTION FOR GRADES
// ==================================
 
function calculateGrade(marks) {
 
    if (marks >= 80) {
 
        return "A";
 
    } else if (marks >= 70) {
 
        return "B";
 
    } else if (marks >= 60) {
 
        return "C";
 
    } else if (marks >= 50) {
 
        return "D";
 
    } else {
 
        return "F";
 
    }
 
}
 
 
// ==================================
// 3. CALCULATE RESULT WHEN BUTTON
// IS CLICKED
// ==================================
 
calculateButton.addEventListener("click", function() {
 
 
    // Read the student's name
 
    const studentName = studentNameInput.value.trim();
 
 
    // Read the marks entered by the user
 
    const marksText = marksInput.value;
 
 
    // Check whether the name is empty
 
    if (studentName === "") {
 
        message.textContent = "Please enter the student name.";
 
        resultCard.hidden = true;
 
        return;
 
    }
 
 
    // Check whether the marks field is empty
 
    if (marksText === "") {
 
        message.textContent = "Please enter the marks.";
 
        resultCard.hidden = true;
 
        return;
 
    }
 
 
    // Convert marks into a number
 
    const marks = Number(marksText);
 
 
    // Validate marks
 
    if (Number.isNaN(marks) || marks < 0 || marks > 100) {
 
        message.textContent = "Please enter valid marks between 0 and 100.";
 
        resultCard.hidden = true;
 
        return;
 
    }
 
 
    // Calculate grade using the function
 
    const grade = calculateGrade(marks);
 
 
    // Decide pass or fail
 
    let status;
 
    if (marks >= 50) {
 
        status = "PASS";
 
    } else {
 
        status = "FAIL";
 
    }
 
 
    // Display result on the webpage
 
    displayName.textContent = "Student Name: " + studentName;
 
    displayMarks.textContent = "Obtained Marks: " + marks + " / 100";
 
    displayGrade.textContent = "Grade: " + grade;
 
    displayStatus.textContent = "Result: " + status;
 
 
    // Show the result section
 
    resultCard.hidden = false;
 
    message.textContent = "Result calculated successfully!";
 
 
    // Display information in the Console
 
    console.log("Student:", studentName);
 
    console.log("Marks:", marks);
 
    console.log("Grade:", grade);
 
    console.log("Status:", status);
 
});
 
 
// ==================================
// 4. CLEAR BUTTON
// ==================================
 
clearButton.addEventListener("click", function() {
 
    studentNameInput.value = "";
 
    marksInput.value = "";
 
    resultCard.hidden = true;
 
    message.textContent = "Enter student information to calculate the result.";
 
    studentNameInput.focus();
 
});
