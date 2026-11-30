// Basic variables
let fullName = "Test User";
let email = "test@example.com";
const applicationName = "Job Portal Application";

// Number variables
let variableSalary = 50000;
let numberOfVacancies = 5;

// Boolean variables
let isRegistered = true;
let isLoggedIn = false;
let isShortlisted = false;

// Undefined variable
let jobLocation;

// Null variables
let interviewDate = null;
let profilePhoto = null;
let resume = null;

// Job object
let job = {
    jobTitle: "Software Engineer",
    salary: 1000000,
    experience: 3.5,
    isActive: true
};

// Salary calculation
let totalSalary = job.salary + variableSalary;

// Display basic information
console.log(fullName);
console.log(email);
console.log(applicationName);

// Display job information
console.log(job.jobTitle);
console.log(typeof job.jobTitle);

console.log(job.salary);
console.log(typeof job.salary);

console.log(variableSalary);
console.log(typeof variableSalary);

console.log(totalSalary);
console.log(typeof totalSalary);

console.log(job.experience);
console.log(typeof job.experience);

console.log(numberOfVacancies);
console.log(typeof numberOfVacancies);

// Display Boolean values
console.log(isRegistered);
console.log(typeof isRegistered);

console.log(job.isActive);
console.log(typeof job.isActive);

console.log(isLoggedIn);
console.log(typeof isLoggedIn);

console.log(isShortlisted);
console.log(typeof isShortlisted);

// Display undefined and null values
console.log(jobLocation);
console.log(typeof jobLocation);

console.log(interviewDate);
console.log(typeof interviewDate);

console.log(profilePhoto);
console.log(typeof profilePhoto);

console.log(resume);
console.log(typeof resume);

// Display complete object
console.log(job);
console.log(typeof job);