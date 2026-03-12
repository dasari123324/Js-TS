//Verify the Password Complexity by providing different password inputs. Acceptance Criteria : Password length should be minimum 8, 
// It should contain at least one character, one special character, one numeric, one upper case and lower case letter. Input : Password@1 Output : True

function passwordValidity(password)
{



    if(password.length < 8)
    {
        return false;
    }
        let hasUpper = false;
        let hasLower = false;
        let hasNumeric = false;
        let hasSpecial = false;
        const specialChars = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

        for (let char of password)
        {
            if (char>='A' && char<='Z')
            {
                hasUpper = true;
            }
            else if (char>='a' && char<='z')
            {
                hasLower = true;
            }
            else if (char>='0' && char<='9')
            {
                hasNumeric = true;
            }
            else if (specialChars.includes(char))
            {
                hasSpecial = true;
            }
        }
        return hasUpper && hasLower && hasNumeric && hasSpecial;
    }


console.log(passwordValidity("Password@1"))
console.log(passwordValidity("Passwo1"))