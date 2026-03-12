// Replace ‘/’ in Dates to give only Numeric output

function replace(a)
{
    a = a.split('/').join('');
    console.log(a);
}

replace('12/05/2024')