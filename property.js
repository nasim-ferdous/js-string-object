const person = {
  name: "Sodor Uddin",
  age: 25,
  profession: "Developer",
  salary: 25000,
  married: true,
  "fav places": ["bandorbon", "saintmartin"],
};
// console.log(person);
// Dot Notation
// Dot(.) diye object er property er value access kora

// console.log(person.profession);
const income = person.salary;
// console.log(income);
// console.log(person.fav places);// Not possible

// Bracket Notation
// Bracket diye access kora

console.log(person["age"]);
const boyos = person["age"];
// console.log(boyos);
console.log(person["fav places"]);
const keyname = "profession";
console.log(person[keyname]);
