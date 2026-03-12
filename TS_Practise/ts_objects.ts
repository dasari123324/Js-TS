var student = {
    firstname: "John Doe",
    lastname: "Dasari",
    score: 85
}

console.log(student.firstname);
console.log(student.score);

for (var item in student)
{
    console.log(item);
    console.log(student[item]);
}

var { firstname, lastname } = student; // destructuring assignment
console.log(firstname+ " "+lastname);


