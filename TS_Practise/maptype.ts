// Map - A Map is a collection of key-value pairs where each key is unique. 
// It allows you to store and retrieve values based on their associated keys. 
// Maps are useful when you need to associate data with specific keys and want to maintain the order of insertion.

let studentScoresMap = new Map([["John",90],["Santosh",100],["Priyanka",95]]);

console.log(studentScoresMap.get("John")); // to get the value of a key
studentScoresMap.set("Rohit",85); // to add a new key value pair to the map
console.log(studentScoresMap);

studentScoresMap.delete("Santosh"); // to delete a key value pair from the map
console.log(studentScoresMap.has("Santosh")); // to check if a key exists in the map
console.log(studentScoresMap);

console.log(studentScoresMap.size); // to get the number of key value pairs in the map
console.log(studentScoresMap.keys()); // to get all the keys in the map
console.log(studentScoresMap.values()); // to get all the values in the map
console.log(studentScoresMap.entries()); // to get all the key value pairs in the map  

for (let key of Array.from(studentScoresMap.keys())) { // to iterate over the keys of the map
    console.log(key);
    console.log(studentScoresMap.get(key));
}

studentScoresMap.clear(); // to clear all the key value pairs from the map
console.log(studentScoresMap);




