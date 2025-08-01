const person = {
  name: "Sodor Uddin",
  age: 25,
  profession: "Developer",
  salary: 25000,
  married: true,
  "fav places": ["bandorbon", "saintmartin"],
};
person.salary = 30000;
person["age"] = 26;
person["fav places"] = ["maldives", "pataya"];

const propName = "profession";
person[propName] = "Devops";
console.log(person);
