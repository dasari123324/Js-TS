// Check if an Expression is Balanced or not

let expression = "{[()]}"
let stack = []

let isBalanced = true;

for(let i = 0; i< expression.length; i++)
{
    const char = expression[i]

    if (char === '(' || char === '[' || char === '{')
    {
        stack.push(char)

    }

    else 
    {
        if(stack.length==0)
        {
            isBalanced = false
            break;
        }

    const last = stack.pop()

    if ((char === ')' && last !== '(') || (char === ']' && last !== '[') || (char === '}' && last !== '{'))
    {
        isBalanced = false
        break;
    }
}
}

if (stack.length !== 0)
{
    isBalanced = false
}

console.log(isBalanced)

//----------------------------------

let expression2 = "{[()]}"
let stack1 = []
let pairs = {')':'(', ']':'[', '}':'{'}

for (let char of expression2)
{
    if (char === '(' || char === '[' || char === '{')
    {
        stack1.push(char)
    }
    else
    {
        if (stack1.pop() !== pairs[char])
        {
            console.log("Expression is NOT Balanced")
            break;
            
        }
    }

}

console.log(stack1.length === 0 ? "Expression is Balanced" : "Expression is not Balanced")