//[CHAPTER # 14 TO 16]
//  Q1
// var studentNames = [];

// console.log(studentNames);
// document.write(studentNames);
// alert(studentNames);

//  Q2
// var studentName ={}

// console.log(studentNames);
// document.write(studentNames);
// alert(studentNames);

//  Q3
// var string = ["Ali","Ahmed", "Moiz", "Hassan"];

//  Q4
// var number = [1,2,3,4,5,6,7,8,9];

// Q5
// var boolean = [true,false,true,false,true,false,]

//  Q6
// var mixedArray = ["Ali", "Ahmed", 20, 50, true, false];

// //  Q7
// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// document.write("<h2>Qualifications:</h2>");

// document.write("1) " + qualifications[0] + "<br>");
// document.write("2) " + qualifications[1] + "<br>");
// document.write("3) " + qualifications[2] + "<br>");
// document.write("4) " + qualifications[3] + "<br>");
// document.write("5) " + qualifications[4] + "<br>");
// document.write("6) " + qualifications[5] + "<br>");
// document.write("7) " + qualifications[6] + "<br>");
// document.write("8) " + qualifications[7] + "<br>");

//  Q8
// var studentNames = ["Michael", "John", "Tony"];

// var studentScores = [320, 230, 480];

// var totalMarks = 500;
// var percentage1 = (studentScores[0] / totalMarks) * 100;
// var percentage2 = (studentScores[1] / totalMarks) * 100;
// var percentage3 = (studentScores[2] / totalMarks) * 100;
// var percentage = [percentage1, percentage2, percentage3];

// document.write("Score of " + studentNames[0] + " is " + studentScores[0] + ". Percentage: " + percentage[0] + "%<br>");
// document.write("Score of " + studentNames[1] + " is " + studentScores[1] + ". Percentage: " + percentage[1] + "%<br>");
// document.write("Score of " + studentNames[2] + " is " + studentScores[2] + ". Percentage: " + percentage[2] + "%<br>"); 

// Q9

// var colors = ["Red", "Green", "Blue"];

// Display starting array
// document.write("<h2>Starting Array</h2>");
// document.write(colors + "<br><br>");


// A: 
// var firstColor = prompt("Enter a color to add at the beginning:");

// colors.unshift(firstColor);

// document.write("<h2>Part A</h2>");
// document.write(colors + "<br><br>");


// B:
// var lastColor = prompt("Enter a color to add at the end:");

// colors.push(lastColor);

// document.write("<h2>Part B</h2>");
// document.write(colors + "<br><br>");


// C:
// colors.unshift("Pink", "Orange");

// document.write("<h2>Part C</h2>");
// document.write(colors + "<br><br>");


// D:
// colors.shift();

// document.write("<h2>Part D</h2>");
// document.write(colors + "<br><br>");


// E: 
// colors.pop();

// document.write("<h2>Part E</h2>");
// document.write(colors + "<br><br>");


// F: 
// var index = Number(prompt("Enter index where you want to add color:"));

// var colorName = prompt("Enter color name:");

// colors.splice(index, 0, colorName);

// document.write("<h2>Part F</h2>");
// document.write(colors + "<br><br>");


// G: 
// var deleteIndex = Number(prompt("Enter index from where you want to delete:"));

// var deleteCount = Number(prompt("How many colors do you want to delete?"));

// colors.splice(deleteIndex, deleteCount);

// document.write("<h2>Part G</h2>");
// document.write(colors + "<br><br>");

//  Q10

// var scores = [320, 230, 480, 120];

// document.write("Scores of Students: " + scores + "<br><br>");

// scores.sort(function(a, b) {
//     return a - b;
// });

// document.write("Ordered Scores of Students: " + scores);


// //  Q11
// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// document.write("<b>Cities List:</b><br>");
// document.write(cities + "<br><br><br>");

// var selectedCities = cities.slice(2, 4);

// document.write("<b>Selected Cities List:</b><br>");
// document.write(selectedCities);

// //  Q12
// var arr = ["This", "is", "my", "cat"];

// document.write("Array: <br>");
// document.write(arr + "<br><br>");

// var result = arr.join(" ");

// document.write("String: <br>");
// document.write(result);

//  Q13
// var devices = ["keyboard", "mouse", "printer", "monitor"];

// document.write("<b>Devices:</b><br>");
// document.write(devices + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[0] + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[1] + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[2] + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[3]);

//  Q14
// var devices = ["keyboard", "mouse", "printer", "monitor"];

// document.write("<b>Devices:</b><br>");
// document.write(devices + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[3] + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[2] + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[1] + "<br><br>");

// document.write("<b>Out:</b><br>");
// document.write(devices[0]);

//  Q15
// let phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony & Haier"];

// document.write("<select>");

// for (let i = 0; i < phones.length; i++) {
//     document.write("<option>" + phones[i] + "</option>");
// }

// document.write("</select>");
