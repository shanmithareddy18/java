function evaluateStudent() {

    let studentName = "Shanmitha";
    let age = 20;
    let isPresent = true;
    let marks = 82;

    let student = {
        name: studentName,
        age: age,
        marks: marks,
        present: isPresent
    };

    let grade;
    let performance;

    if (student.marks >= 90) {
        grade = "A";
    }
    else if (student.marks >= 75) {
        grade = "B";
    }
    else if (student.marks >= 60) {
        grade = "C";
    }
    else if (student.marks >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    switch (grade) {

        case "A":
            performance = "Excellent";
            break;

        case "B":
            performance = "Very Good";
            break;

        case "C":
            performance = "Good";
            break;

        case "D":
            performance = "Average";
            break;

        default:
            performance = "Needs Improvement";
    }

    // Output in terminal
    console.log("Student Name:", student.name);
    console.log("Age:", student.age);
    console.log("Marks:", student.marks);
    console.log("Grade:", grade);
    console.log("Performance:", performance);
}

evaluateStudent();