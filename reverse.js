// Reverse Each Word in a String

let a = "Hello World";

a = a.split(' ')

let result = a.map((word)=>word.split('').reverse().join(''))
console.log(result.join(' '))   

b = a[0].split('').reverse().join('')
c = a[1].split('').reverse().join('')

for(let i = 0; i<a.length;i++)
{
    a[i] = a[i].split('').reverse().join('')
}
console.log(a.join(' '))

console.log(b + ' ' + c)

