// Map - A Map is a collection of key-value pairs where each key is unique. 
// It allows you to store and retrieve values based on their associated keys. 
// Maps are useful when you need to associate data with specific keys and want to maintain the order of insertion.
var studentScores = new Map([["John", 90], ["Santosh", 100], ["Priyanka", 95]]);
console.log(studentScores.get("John")); // to get the value of a key
studentScores.set("Rohit", 85); // to add a new key value pair to the map
console.log(studentScores);
studentScores.delete("Santosh"); // to delete a key value pair from the map
console.log(studentScores.has("Santosh")); // to check if a key exists in the map
console.log(studentScores);
console.log(studentScores.size); // to get the number of key value pairs in the map
console.log(studentScores.keys()); // to get all the keys in the map
console.log(studentScores.values()); // to get all the values in the map
console.log(studentScores.entries()); // to get all the key value pairs in the map  
for (var _i = 0, _a = Array.from(studentScores.keys()); _i < _a.length; _i++) { // to iterate over the keys of the map
    var key = _a[_i];
    console.log(key);
    console.log(studentScores.get(key));
}
studentScores.clear(); // to clear all the key value pairs from the map
console.log(studentScores);
