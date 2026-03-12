enum Gender {
    Male,
    Female
}

console.log(Gender.Male)
console.log(Gender.Female)
console.log(Gender[0])
console.log(Gender[1])

enum Weekends{
    Saturday = 6, // by default index is 0 but with this approach, we can assign index to values
    Sunday = 7
}

console.log(Weekends.Saturday)
console.log(Weekends.Sunday)
console.log(Weekends[6])
console.log(Weekends[7])

// What is enum ? 
// Enum is a user defined data type which consists of set of named constants.
// Collection of constants which can be used and their value doesnt change