/* =====================================================
   JavaScript Practical Examination - Logic Building
   All questions (Q1 - Q7) in a single file.
   Run in the browser console (prompt() needs a browser).
   ===================================================== */


/* ---------- Helper functions (no regex, no built-in shortcuts) ---------- */

function isLetter(ch) {
  return (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z");
}

function isDigit(ch) {
  return ch >= "0" && ch <= "9";
}

function isVowel(ch) {
  var vowels = "aeiouAEIOU";
  for (var i = 0; i < vowels.length; i++) {
    if (ch === vowels[i]) return true;
  }
  return false;
}


/* =====================================================
   SECTION A - BASIC LOGIC BUILDING
   ===================================================== */

/* Q1. Smart Electricity Bill Calculator */
function q1() {
  console.log("---- Q1: Smart Electricity Bill Calculator ----");
  var units = Number(prompt("Enter units consumed:"));

  if (isNaN(units) || units < 0) {
    console.log("Invalid input.");
    return;
  }

  var charges = 0;

  if (units <= 100) {
    charges = units * 2;
  } else if (units <= 200) {
    charges = (100 * 2) + (units - 100) * 3;
  } else {
    charges = (100 * 2) + (100 * 3) + (units - 200) * 5;
  }

  var surcharge = 0;
  if (charges > 1000) {
    surcharge = charges * 5 / 100;
  }

  var finalBill = charges + surcharge;

  console.log("Units Consumed   : " + units);
  console.log("Electricity Charges: Rs." + charges);
  console.log("Surcharge        : Rs." + surcharge);
  console.log("Final Bill Amount: Rs." + finalBill);
}


/* Q2. Number Classification System */
function q2() {
  console.log("---- Q2: Number Classification System ----");
  var num = Number(prompt("Enter a number:"));

  if (isNaN(num)) {
    console.log("Invalid input.");
    return;
  }

  // Positive / Negative / Zero
  if (num > 0) {
    console.log("The number is Positive.");
  } else if (num < 0) {
    console.log("The number is Negative.");
  } else {
    console.log("The number is Zero.");
  }

  // Even / Odd (non-zero only)
  if (num !== 0) {
    if (num % 2 === 0) {
      console.log("The number is Even.");
    } else {
      console.log("The number is Odd.");
    }
  }

  // Divisible by both 3 and 5
  if (num % 3 === 0 && num % 5 === 0) {
    console.log("The number is divisible by both 3 and 5.");
  } else {
    console.log("The number is NOT divisible by both 3 and 5.");
  }

  // Digit count (ignore sign)
  var abs = num < 0 ? -num : num;
  if (abs >= 10 && abs <= 99) {
    console.log("It is a two-digit number.");
  } else if (abs >= 100 && abs <= 999) {
    console.log("It is a three-digit number.");
  } else {
    console.log("It is neither a two-digit nor a three-digit number.");
  }
}


/* =====================================================
   SECTION B - LOOPS AND NUMBER LOGIC
   ===================================================== */

/* Q3. Digital ATM Withdrawal System */
function q3() {
  console.log("---- Q3: Digital ATM Withdrawal System ----");
  var balance = 10000;
  var choice;

  do {
    choice = Number(prompt(
      "ATM MENU\n1. Check Balance\n2. Deposit Money\n3. Withdraw Money\n4. Exit\n\nEnter your choice:"
    ));

    switch (choice) {
      case 1:
        console.log("Current balance: Rs." + balance);
        break;

      case 2:
        var deposit = Number(prompt("Enter deposit amount:"));
        if (isNaN(deposit) || deposit <= 0) {
          console.log("Invalid deposit! Amount must be greater than zero.");
        } else {
          balance = balance + deposit;
          console.log("Rs." + deposit + " deposited successfully. New balance: Rs." + balance);
        }
        break;

      case 3:
        var withdraw = Number(prompt("Enter withdrawal amount:"));
        if (isNaN(withdraw) || withdraw <= 0) {
          console.log("Invalid amount! Enter a positive number.");
        } else if (withdraw > balance) {
          console.log("Insufficient balance! Available: Rs." + balance);
        } else if (withdraw % 100 !== 0) {
          console.log("Withdrawal amount must be a multiple of 100.");
        } else {
          balance = balance - withdraw;
          console.log("Rs." + withdraw + " withdrawn successfully. Remaining balance: Rs." + balance);
        }
        break;

      case 4:
        console.log("Thank you for using the ATM. Goodbye!");
        break;

      default:
        console.log("Invalid choice! Please select 1-4.");
    }
  } while (choice !== 4);
}


/* Q4. Number Pattern Challenge */
function q4() {
  console.log("---- Q4: Number Pattern Challenge ----");
  var n = Number(prompt("Enter a number n:"));

  if (isNaN(n) || n < 1) {
    console.log("Invalid input.");
    return;
  }

  // Forward pattern: 1, 12, 123, ...
  console.log("Pattern:");
  for (var i = 1; i <= n; i++) {
    var row = "";
    for (var j = 1; j <= i; j++) {
      row = row + j;
    }
    console.log(row);
  }

  // Reverse pattern: 12345, 1234, ..., 1
  console.log("Reverse pattern:");
  for (var a = n; a >= 1; a--) {
    var line = "";
    for (var b = 1; b <= a; b++) {
      line = line + b;
    }
    console.log(line);
  }
}


/* =====================================================
   SECTION C - STRING MANIPULATION
   ===================================================== */

/* Q5. Username Validation System */
function q5() {
  console.log("---- Q5: Username Validation System ----");
  var username = prompt("Enter a username:");

  if (username === null) {
    console.log("No input given.");
    return;
  }

  var valid = true;
  var reasons = "";
  var len = username.length;

  // 1. At least 5 characters
  if (len < 5) {
    valid = false;
    reasons += "\n - Must contain at least 5 characters.";
  }

  // 2. No spaces
  var hasSpace = false;
  for (var i = 0; i < len; i++) {
    if (username[i] === " ") {
      hasSpace = true;
      break;
    }
  }
  if (hasSpace) {
    valid = false;
    reasons += "\n - Must not contain spaces.";
  }

  // 3. Starts with an alphabet
  if (len === 0 || !isLetter(username[0])) {
    valid = false;
    reasons += "\n - Must start with an alphabet.";
  }

  // 4. Contains at least one number
  var hasNumber = false;
  for (var k = 0; k < len; k++) {
    if (isDigit(username[k])) {
      hasNumber = true;
      break;
    }
  }
  if (!hasNumber) {
    valid = false;
    reasons += "\n - Must contain at least one number.";
  }

  // 5. Must not end with a number
  if (len > 0 && isDigit(username[len - 1])) {
    valid = false;
    reasons += "\n - Must not end with a number.";
  }

  if (valid) {
    console.log("Username \"" + username + "\" is VALID. All conditions satisfied.");
  } else {
    console.log("Username \"" + username + "\" is INVALID. Reason(s):" + reasons);
  }
}


/* Q6. Word Analyzer */
function q6() {
  console.log("---- Q6: Word Analyzer ----");
  var sentence = prompt("Enter a sentence:");

  if (sentence === null || sentence.length === 0) {
    console.log("No sentence entered.");
    return;
  }

  var totalChars = 0;   // excluding spaces
  var vowels = 0;
  var consonants = 0;
  var spaces = 0;

  for (var i = 0; i < sentence.length; i++) {
    var ch = sentence[i];
    if (ch === " ") {
      spaces++;
    } else {
      totalChars++;
      if (isLetter(ch)) {
        if (isVowel(ch)) {
          vowels++;
        } else {
          consonants++;
        }
      }
    }
  }

  // Reverse the sentence (character by character)
  var reversed = "";
  for (var r = sentence.length - 1; r >= 0; r--) {
    reversed += sentence[r];
  }

  // Find the longest word
  var longest = "";
  var current = "";
  for (var w = 0; w <= sentence.length; w++) {
    if (w === sentence.length || sentence[w] === " ") {
      if (current.length > longest.length) {
        longest = current;
      }
      current = "";
    } else {
      current += sentence[w];
    }
  }

  console.log("Total characters (excluding spaces): " + totalChars);
  console.log("Vowels     : " + vowels);
  console.log("Consonants : " + consonants);
  console.log("Spaces     : " + spaces);
  console.log("Reversed sentence: " + reversed);
  console.log("Longest word     : " + longest);
}


/* =====================================================
   SECTION D - REAL-WORLD LOGIC CHALLENGE
   ===================================================== */

/* Q7. Shopping Mall Billing System */
function q7() {
  console.log("---- Q7: Shopping Mall Billing System ----");
  var customerName = prompt("Enter customer name:");
  var count = Number(prompt("Enter number of products purchased:"));

  if (isNaN(count) || count < 1) {
    console.log("Invalid number of products.");
    return;
  }

  var totalAmount = 0;
  var totalQuantity = 0;

  for (var i = 1; i <= count; i++) {
    var pName = prompt("Product " + i + " - Enter product name:");
    var pPrice = Number(prompt("Product " + i + " - Enter price:"));
    var pQty = Number(prompt("Product " + i + " - Enter quantity:"));

    if (isNaN(pPrice) || isNaN(pQty) || pPrice < 0 || pQty < 0) {
      console.log("Invalid price/quantity for " + pName + ". Skipping this product.");
      continue;
    }

    totalAmount += pPrice * pQty;
    totalQuantity += pQty;
  }

  // Discount slabs
  var discountPercent = 0;
  if (totalAmount >= 10000) {
    discountPercent = 15;
  } else if (totalAmount >= 5000) {
    discountPercent = 10;
  } else if (totalAmount >= 1000) {
    discountPercent = 5;
  }

  var discount = totalAmount * discountPercent / 100;

  // Additional Rs.100 discount if more than 5 products (total quantity)
  var additionalDiscount = 0;
  if (totalQuantity > 5) {
    additionalDiscount = 100;
  }

  var finalAmount = totalAmount - discount - additionalDiscount;

  var category = "Regular Customer";
  if (finalAmount > 10000) {
    category = "Premium Customer";
  }

  console.log("----------- BILL SUMMARY -----------");
  console.log("Customer Name      : " + customerName);
  console.log("Total Products     : " + totalQuantity);
  console.log("Total Amount       : Rs." + totalAmount);
  console.log("Discount           : Rs." + discount);
  console.log("Additional Discount: Rs." + additionalDiscount);
  console.log("Final Amount       : Rs." + finalAmount);
  console.log("Customer Category  : " + category);
}


/* =====================================================
   MAIN MENU - choose which question to run
   ===================================================== */

function main() {
  var option;

  do {
    option = Number(prompt(
      "JAVASCRIPT PRACTICAL EXAM\n\n" +
      "1. Q1 - Electricity Bill Calculator\n" +
      "2. Q2 - Number Classification\n" +
      "3. Q3 - ATM Withdrawal System\n" +
      "4. Q4 - Number Pattern\n" +
      "5. Q5 - Username Validation\n" +
      "6. Q6 - Word Analyzer\n" +
      "7. Q7 - Shopping Mall Billing\n" +
      "0. Exit\n\nEnter question number:"
    ));

    switch (option) {
      case 1: q1(); break;
      case 2: q2(); break;
      case 3: q3(); break;
      case 4: q4(); break;
      case 5: q5(); break;
      case 6: q6(); break;
      case 7: q7(); break;
      case 0: console.log("Exiting. Good luck!"); break;
      default: console.log("Invalid option. Choose 0-7.");
    }
  } while (option !== 0);
}

main();
