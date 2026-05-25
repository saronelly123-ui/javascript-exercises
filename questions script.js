// ===============================
// 1. ATM Withdrawal
// ===============================
let balance = 50000;
let withdrawAmount = 10000;

console.log(balance >= withdrawAmount);

if (withdrawAmount <= balance) {
    console.log("Withdrawal successful");
} else {
    console.log("Insufficient balance");
}


// ===============================
// 2. Student Admission
// ===============================
let marks = 75;
let hasCertificate = true;

console.log(marks >= 70 || hasCertificate);

if (marks >= 70 || hasCertificate) {
    console.log("Student qualifies");
} else {
    console.log("Student does not qualify");
}


// ===============================
// 3. Online Food Delivery
// ===============================
let orderAmount = 25000;
let isPremiumUser = false;

console.log(orderAmount > 20000 || isPremiumUser);

if (orderAmount > 20000 || isPremiumUser) {
    console.log("Free delivery");
} else {
    console.log("Delivery payment required");
}


// ===============================
// 4. School Attendance
// ===============================
let attendance = 92;

console.log(attendance >= 90);

if (attendance >= 90) {
    console.log("Excellent attendance");
} else if (attendance < 75) {
    console.log("Low attendance");
} else {
    console.log("Good attendance");
}


// ===============================
// 5. Password Validation
// ===============================
let savedPassword = "admin123";
let inputPassword = "admin123";

console.log(savedPassword === inputPassword);

if (savedPassword === inputPassword) {
    console.log("Password correct");
} else {
    console.log("Wrong password");
}


// ===============================
// 6. Car Speed Monitoring
// ===============================
let speed = 65;

console.log(speed >= 30 && speed <= 80);

if (speed > 80) {
    console.log("Overspeeding");
} else if (speed < 30) {
    console.log("Too slow");
} else {
    console.log("Normal speed");
}


// ===============================
// 7. Bus Seat Booking
// ===============================
let availableSeats = 20;
let requestedSeats = 5;

console.log(requestedSeats <= availableSeats);

if (requestedSeats <= availableSeats) {
    console.log("Booking successful");
} else {
    console.log("Not enough seats");
}


// ===============================
// 8. Electricity Usage
// ===============================
let unitsUsed = 140;

console.log(unitsUsed > 100);

if (unitsUsed > 100) {
    console.log("High usage");
} else {
    console.log("Normal usage");
}


// ===============================
// 9. Employee Salary
// ===============================
let salary = 350000;

console.log(salary > 300000);

if (salary === 500000) {
    console.log("Exact salary matched");
} else {
    console.log("Different salary");
}


// ===============================
// 10. Hospital Emergency
// ===============================
let temperature = 40;
let heartRate = 55;

console.log(temperature > 39 && heartRate < 60);

if (temperature > 39 && heartRate < 60) {
    console.log("Emergency");
} else {
    console.log("Normal condition");
}


// ===============================
// 11. Mobile Data Bundle
// ===============================
let dataBalance = 500;

console.log(dataBalance !== 0);

if (dataBalance > 1000) {
    console.log("Enough data");
} else if (dataBalance < 100) {
    console.log("Low data");
} else {
    console.log("Average data");
}


// ===============================
// 12. Gym Membership
// ===============================
let age = 22;
let membershipPaid = true;

console.log(age >= 18 && membershipPaid);

if (age >= 18 && membershipPaid) {
    console.log("Access granted");
} else {
    console.log("Access denied");
}


// ===============================
// 13. Phone Battery
// ===============================
let battery = 15;

console.log(battery < 20);

if (battery === 100) {
    console.log("Battery full");
} else if (battery < 20) {
    console.log("Low battery");
} else {
    console.log("Battery okay");
}


// ===============================
// 14. Hotel Booking
// ===============================
let roomsAvailable = 12;
let roomsRequested = 3;

console.log(roomsRequested <= roomsAvailable);

if (roomsAvailable === 0) {
    console.log("Hotel full");
} else {
    console.log("Room booked");
}


// ===============================
// 15. Flight Check-in
// ===============================
let passportValid = true;
let ticketPaid = true;

console.log(passportValid && ticketPaid);

if (passportValid && ticketPaid) {
    console.log("Passenger can board");
} else {
    console.log("Boarding denied");
}


// ===============================
// 16. E-learning Platform
// ===============================
let completedLessons = 15;
let quizPassed = true;

console.log(completedLessons > 10 && quizPassed);

if (completedLessons > 10 && quizPassed) {
    console.log("Certificate awarded");
} else {
    console.log("Complete more requirements");
}


// ===============================
// 17. Smart Home Security
// ===============================
let doorLocked = true;
let alarmOn = true;

console.log(doorLocked && alarmOn);

if (doorLocked && alarmOn) {
    console.log("House secure");
} else {
    console.log("House not secure");
}


// ===============================
// 18. Online Gaming Access
// ===============================
let userAge = 15;
let parentPermission = true;

console.log(userAge >= 18 || parentPermission);

if (userAge >= 18 || parentPermission) {
    console.log("Gaming access granted");
} else {
    console.log("Gaming access denied");
}


// ===============================
// 19. Fuel Station
// ===============================
let fuelAvailable = 100;
let fuelNeeded = 40;

console.log(fuelNeeded <= fuelAvailable);

if (fuelAvailable === 0) {
    console.log("Fuel empty");
} else {
    console.log("Fuel available");
}


// ===============================
// 20. Online Course Payment
// ===============================
let paymentMade = true;
let coursePrice = 75000;

console.log(paymentMade);

if (paymentMade && coursePrice > 50000) {
    console.log("Course access granted");
} else {
    console.log("Payment required");
}


// ===============================
// 21. Warehouse Inventory
// ===============================
let stock = 200;
let soldItems = 50;

console.log(stock > soldItems);

if (stock === 0) {
    console.log("Out of stock");
} else {
    console.log("Stock available");
}


// ===============================
// 22. Movie Streaming Access
// ===============================
let subscriptionActive = true;
let internetConnected = true;

console.log(subscriptionActive && internetConnected);

if (subscriptionActive && internetConnected) {
    console.log("Streaming started");
} else {
    console.log("Cannot stream");
}


// ===============================
// 23. Traffic Light System
// ===============================
let lightColor = "green";

console.log(lightColor !== "yellow");

switch (lightColor) {
    case "red":
        console.log("Stop");
        break;

    case "green":
        console.log("Go");
        break;

    case "yellow":
        console.log("Ready to stop");
        break;

    default:
        console.log("Invalid color");
}


// ===============================
// 24. Weather Alert
// ===============================
let weatherTemperature = 8;
let isRaining = true;

console.log(weatherTemperature < 10 && isRaining);

if (weatherTemperature < 10 && isRaining) {
    console.log("Cold weather alert");
} else {
    console.log("Weather normal");
}


// ===============================
// 25. Library Borrowing
// ===============================
let booksBorrowed = 2;
let maxBooks = 5;

console.log(booksBorrowed < maxBooks);

if (booksBorrowed < maxBooks) {
    console.log("Can borrow more books");
} else {
    console.log("Borrowing limit reached");
}


// ===============================
// 26. Restaurant Table Reservation
// ===============================
let tablesAvailable = 4;
let customers = 2;

console.log(tablesAvailable > 0);

if (tablesAvailable >= customers) {
    console.log("Reservation successful");
} else {
    console.log("No tables available");
}


// ===============================
// 27. Water Tank Monitoring
// ===============================
let waterLevel = 15;

console.log(waterLevel !== 0);

if (waterLevel < 20) {
    console.log("Low water level");
} else if (waterLevel === 100) {
    console.log("Tank full");
} else {
    console.log("Water level normal");
}


// ===============================
// 28. Employee Login System
// ===============================
let username = "admin";
let password = "12345";

console.log(username === "admin" && password === "12345");

if (username === "admin" && password === "12345") {
    console.log("Login successful");
} else {
    console.log("Login failed");
}


// ===============================
// 29. Online Donation Platform
// ===============================
let donationAmount = 15000;
let isVerified = true;

console.log(donationAmount > 10000 && isVerified);

if (donationAmount > 10000 && isVerified) {
    console.log("Donation recognized");
} else {
    console.log("Donation normal");
}


// ===============================
// 30. Smart Parking System
// ===============================
let hoursParked = 7;
let paymentCompleted = false;

console.log(hoursParked > 5 && !paymentCompleted);

if (hoursParked > 5 && !paymentCompleted) {
    console.log("Penalty applies");
} else {
    console.log("No penalty");
}