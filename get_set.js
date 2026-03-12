class Person {
    constructor(age) {
      this._age = age   // internal property
    }
  
    // Getter → used to read value
    get age() {
      return this._age
    }
  
    // Setter → used to update value with validation
    set age(value) {
      if (value > 0) {
        this._age = value
      } else {
        console.log("Age cannot be negative")
      }
    }
  }
  
  let p1 = new Person(25)
  
  console.log(p1.age)   // 25 (getter runs)
  
  p1.age = 30           // setter runs
  console.log(p1.age)   // 30
  
  p1.age = -5           // setter blocks invalid valueß
  console.log(p1.age)   // still 30
  