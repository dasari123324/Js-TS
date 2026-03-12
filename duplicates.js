let a = [1,2,3,3,4,2,1]
let dupe = []

for (let i = 0; i< a.length; i++)
{
    if (a.indexOf(a[i]) !== i && !dupe.includes(a[i]))
    {
        dupe.push(a[i])
    }
}

console.log(dupe)

console.log(31 % 10)
console.log(Math.floor(31/10))