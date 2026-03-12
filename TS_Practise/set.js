var courses = new Set();
courses.add("Mathematics");
courses.add("Physics");
courses.add("Chemistry");
courses.add("Chemistry"); // Duplicates will not be added to the set
console.log(courses.size); // to get the number of elements in the set
console.log(courses.values()); // to get all the values in the set
courses.forEach(function (course) { return console.log(course); }); // to iterate over the values in the set
