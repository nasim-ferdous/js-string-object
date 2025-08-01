const school = "RAJ Uk Uttara School";
console.log(school);
console.log(school.toLowerCase());
console.log(school.toUpperCase());
// string's letter can be convert to lower or upper case

const subject = "Chemistry";
const book = "chemistry";
if (subject.toLowerCase() === book.toLowerCase()) {
  console.log("Fatai felbo ");
} else {
  console.log("Sob ses");
}

const drink = "water";
const liquid = "   water  ";
if (drink.trim() === liquid.trim()) {
  console.log("panir opor nam life");
} else {
  console.log("we can not drink sea water");
}
//  trim kore duita string er white space thakle balance kora jai
