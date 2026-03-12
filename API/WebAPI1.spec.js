import {test,expect,request} from '@playwright/test';

const LoginPayload = {userEmail: "dasarisantosh07@gmail.com", userPassword: "Qwerty@123"};

test("Web API Login Test", async()=>{
    
    const apiContext = await request.newContext();
    const LoginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',{data:LoginPayload})

    const LoginResponseJson = await LoginResponse.json();
    const token = LoginResponseJson.token;

    expect(LoginResponse.status()).toBe(200);
    expect(LoginResponse.ok()).toBeTruthy();

    console.log(LoginResponseJson);


});