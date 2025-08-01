const college = {
  name: "vnc",
  class: ["11", "12"],
  events: ["science fair", "bijoy dibos", "21 feb"],
  unique: {
    color: "blue",
    result: {
      gpa: 5,
      merit: "top",
    },
  },
};
// console.log(college);
// console.log(college.name);
// console.log(college.unique);
// console.log(college.unique.color);
// console.log(college.unique.result);
// console.log(college.unique.result.merit);
// college.unique.result.merit = "top top top most";
// console.log(college.unique.result.merit);
// console.log(college.events);
// console.log(college.events[1]);
// college.events[1] = "16 dec";
// console.log(college.events[1]);

delete college.class;
console.log(college);
