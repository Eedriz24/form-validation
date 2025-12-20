//Full Name Validation
let fullName = prompt("Enter the Full Name");

function validateFullname(fullName) {
  if (fullName === "" || fullName.split(/\s+/).length < 2) {
    return "Enter at least two words for full name.";
  } else {
    return "This is Valid";
  }
}
alert(validateFullname(fullName));

// Email validation with Patterns
let email = prompt("Please Enter the email address");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  if (!emailPattern.test(email)) {
    return "Invalid Email";
  } else {
    return "Email format is correct";
  }
}
alert(validateEmail(email));

//Password Validation
let password = prompt("Enter your password");
function validatePasswordFormat(password) {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

  if (!passwordRegex.test(password)) {
    return "Invalid format";
  } else {
    return true;
  }
}

alert(validatePasswordFormat(password));


// Confirm password
let confirmPassword = prompt("Confirm Password");
function cPassword(confirmPassword) {
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  } else {
    return "Correct Password";
  }
}
alert(cPassword(confirmPassword));

// Age validation
let age = prompt("Enter your age");
function ageValidation(age) {
  if (isNaN(age) || age < 18) {
    return "You must be at least 18 years old.";
  } else {
    return "Age is valid";
  }
}
alert(ageValidation(age));

