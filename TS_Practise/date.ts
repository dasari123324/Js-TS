let expirydate:any = new Date();
console.log(expirydate);
console.log(expirydate.getDate()); // to get the date of the month
console.log(expirydate.getMonth()); // to get the month (0-11) where 0 is January and 11 is December
console.log(expirydate.getFullYear()); // to get the year
console.log(expirydate.getHours()); // to get the hours (0-23)
console.log(expirydate.getMinutes()); //    to get the minutes (0-59)
console.log(expirydate.toTimeString());  // to get the time in string format
expirydate.setDate(21); // to set the date of the month
console.log(expirydate);


let expirydate1:any = new Date("2025-12-22");
console.log(expirydate1);

