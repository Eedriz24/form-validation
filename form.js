//Full Name Validation
let fullName = prompt("Enter the Full Name");
console.log(validateFullname(fullName));

function validateFullname(fullName) {
  if (fullName === "" || fullName.split(/\s+/).length < 2) {
    return "Enter at least two words for full name.";
  } else {
    return "This is Valid";
  }
}

// Email validation
let email = prompt("Please Enter the email address");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(validateEmail(email));

function validateEmail(email) {
  if (!emailPattern.test(email)) {
    return "Invalid Email";
  } else {
    return "Email format is correct";
  }
}

//Password Validation with passwordRegex
let password = prompt("Enter your password");
console.log(validatePasswordFormat(password));
function validatePasswordFormat(password) {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

  if (!passwordRegex.test(password)) {
    return "Invalid format";
  } else {
    return true;
  }
}

// Confirm password
let confirmPassword = prompt("Confirm Password");
console.log(cPassword(confirmPassword));
function cPassword(confirmPassword) {
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  } else {
    return "Correct Password";
  }
}

// Age validation

let age = prompt("Enter your age");
console.log(ageValidation(age));

function ageValidation(age) {
  if (isNaN(age) || age < 18) {
    return "You must be at least 18 years old.";
  } else {
    return "Age is valid";
  }
}

// Final check
/* if (isValid) {
      alert("Submission successful!");
      // this.submit(); // Uncomment to allow actual form submission
    }
  }); */
