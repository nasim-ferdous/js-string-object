const address = "andorkilla";
const part = address.slice(2, 5);
// slice kore string er j kono nmbr er index theke j kono nmbr er index porjonto cut kora jai.
// console.log(part);

const sentence = "I am a good and hard working person";
// console.log(sentence.split());
// console.log(sentence.split(""));
// console.log(sentence.split(" "));
// console.log(sentence.split("a"));
// console.log(sentence.split("a "));

const friendstr = "rahim,karim,muhim,suhim,lumim,dubin";
const friend = friendstr.split(",");
// console.log(friend);
// string er vitorer element gula split er vitor j kono symble diye element gula k vag vag kore array er vitor prokas kora jai.

const realFriend = ["rahim", "karim", "muhim", "suhim", "lumim", "dubin"];
console.log(realFriend);
console.log(realFriend.join());
console.log(realFriend.join("|"));
console.log(realFriend.join("-"));
// Array er j kono elements k . join() er maddhome j kono symble diye string e change korte pari.
