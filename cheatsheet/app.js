/* {} [] @ # $ & */

//window.alert("This is a pop up window alert!");

//variables
/*
let
const = unchangeable
var
//in functions we always use the variable that is assigned inside of the function (local), this has priority over the outside-of-the-function variable (global) which is used if there is no local variable used
//also function cannot use a local variable of another function
 */



/*
//searching in HTML and changing in JS
document.getElementById("h1-id").textContent = "Welcome in JS code"; //find something with assigned id then change that to this new string
document.getElementById("p1-id").textContent = "Changed text of the paragraph in JS";
*/



/*
//variables
let age; //make a variable
age = 31; //assign a value to it
console.log(`You are ${age} years old!`); //print it in the console on the webpage (ctrl+shift+I) CAREFUL use ´´ not "" because then the variable will not work

let firstName = "Sunny"; //variable with assigned value
console.log(typeof firstName); //What type of parameter is it? This one is string

const online = "False";
const status = document.getElementById("status-id"); //search in HTML document said id and make a variable of it
status.textContent = online === "True" ? "Yes" : "No"; //is your online status True? Then say Yes, otherwise No. This says it on the page, not in console. If this line in JS code is missing, it will display what is written in HTML (in this case only "online")
*/



/*
//arithmetic operators
let numberVar = 12;
//all of the below add 1 in different ways, of course it can be done with -, *, /, ** (to the power of), % (modulo = remainder)
//in case of more than one operator, it first solves equations in (), then **, then * / %, lastly + -
numberVar = numberVar + 1;
numberVar += 1;
numberVar++;
console.log(numberVar);
*/



/*
//user input
//simple window-pop
let username;
username = window.prompt("What is your username?"); //pop up window form
console.log(`Your username is: ${username} `);  //this wil print it in the console

//partly HTML form
let submitted = document.getElementById("button-id").onclick = function() { //after clicking on the button the function written below happens
    const submittedUsername = document.getElementById("input-id").value; //assigning the sumbitted value to the variable
    console.log(`Your username is: ${submittedUsername} `); //printing it in console
    //document.getElementById("h1-id").textContent = `Hello ${submittedUsername}!` //changing header from Welcome (in HTML) to this personal greeting
    document.getElementById("h1-id").textContent = "Hello" + submittedUsername + "!" //if you cannot type dollar sign easily...
};
*/



/*
//type conversion (from string to number etc)
let age = window.prompt("How old are you?");
age = Number(age); //without this, the answer will be a string and adding anither number will just write it after the former one, not add it as in equation
age+=1;
console.log(`Next year you will be ${age} years old.`)
let variable = 2.51;
let another = 3;
variable = Math.round(variable); //round
variable = Math.floor(variable); //round down
variable = Math.ceil(variable); //round up
variable = Math.trunc(variable); //erase anything behind decimal
variable = Math.pow(variable, another); //variable to the power of another
variable = Math.sqrt(variable); //square root
variable = Math.log(variable);
variable = Math.sin(variable);
variable = Math.cos(variable);
variable = Math.tan(variable);
variable = Math.abs(variable); //absolute value
variable = Math.sign(variable); //if negative number then -1, if 0 then 0, if positive number then +1
let max = Math.max(variable, another);
let min = Math.min(variable, another);
let ranNum = Math.random(); //between 0 and 1
let ranNum = Math.random() * 6; //between 0 and 6
let ranNum = Math.floor(Math.random() * 6); //between 0 and 5 without hte decimal part
let ranNum = Math.floor(Math.random() * 6) + 1; //between 1 and 6
*/



/*
//counter program (+html)
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0;

increaseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
};

decreaseBtn.onclick = function() {
    count--;
    countLabel.textContent = count;
};

resetBtn.onclick = function() {
    count = 0;
    countLabel.textContent = count;
};
*/



//random number generator (+html)
/*
const min = 50;
const max = 100;
let randomNum = Math.floor(Math.random() * (max - min)) + min;
console.log(randomNum);
*//*
const randomButton = document.getElementById("randomButton");
const randomLabel = document.getElementById("randomLabel");
const min = 1;
const max = 6; //six-sided dice
let randomNum;

randomButton.onclick = function() {
    randomNum = Math.floor(Math.random() * max) + min;
    randomLabel.textContent = randomNum;
}
*/



//conditions (if) (+html for age)
/*
let time = 9;

if(time < 12){
    console.log("Good morning!");
}
else{
    console.log("Good afternoon!");
}
/*-------------------------------------------------------------------------*/
/*
let isStudent = true;

if(isStudent){
    console.log("You are a student!");
}
else{
    console.log("You are not a student!");
}
/*-------------------------------------------------------------------------*/
/*
let drivingAge = 26;
let hasLicense = false;

if(drivingAge >= 16){
    console.log("You are old enough to drive!");

    if(hasLicense){
        console.log("You have your license!");
    }
    else{
        console.log("You do not have a license yet!");
    }
}
else{
    console.log("You must be 16+ to have a license!");
}
/*-------------------------------------------------------------------------*/
/*
const ifText = document.getElementById("ifText");
const ifSubmit = document.getElementById("ifSubmit");
const resultElement = document.getElementById("resultElement");
let age;

ifSubmit.onclick = function() {

   age = ifText.value;
   age = Number(age);
   if(age > 100){
        resultElement.textContent = `You are too old to enter this site!`;
    }
    else if(age >= 18){
        resultElement.textContent = `You are old enough to enter the site.`;
    }
    else if(age == 0){
        resultElement.textContent = `You were just born!`;
    }
    else if(age < 0){
        resultElement.textContent = `Your age cannot be below 0!`;
    }
    else{
        resultElement.textContent = `You must be 18+ to enter this site!`;
    }
}
*/
/*-------------------------------------------------------------------------*/
//shortcut - ternary operator
/*
let age = 21;
let message = age >= 18 ? "You're an adult" : "You're a minor"; //let variable be named and have a condition, is it met? say this, is it not: say this instead
console.log(message);

let time = 16;
let greeting = time < 12 ? "Good morning!" : "Good afternoon!";
console.log(greeting);

let isStudent = true;
let studentStatus = isStudent ? "You are a student!" : "You are NOT a student!";
console.log(studentStatus);

let purchaseAmount = 19;
let discount = purchaseAmount >= 100 ? 10 : 0; // can you get discount = did you pay more than 100? then you get 10% off, you paid less - then your discount is 0%
console.log(`Your total is $${purchaseAmount - purchaseAmount * (discount/100)}`)
/*-------------------------------------------------------------------------*/
// AND = &&, OR = || (altGr+leftShift+"¨"), NOT = !
/*
const temp = 20;

if(temp > 0 && temp <= 30){
    console.log("The weather is nice.");
}
else{
    console.log("The weather doesnt look too good.");
}
const isSunny = false;

if(!isSunny){
    console.log("It is CLOUDY!");
}
else{
    console.log("It is SUNNY");
}
*/



//while loop (+annoying pop up window, probably made a mistake somewhere along the way)
/*
let username = "";

while(username === "" || username === null){ //the condition "" is met when I will not put anything and hit OK, null will be the result of "cancel"
    username = window.prompt("Enter your name"); //the window prompt will keep appearing until the name is filled in
}
console.log("Hello " + username);

let userName; //this would return undefined if not for the "do" method
do{
    userName = window.prompt("Enter your name");
}while(userName === "" || userName === null)
console.log("Hello " + userName);

let loggedIn = false;
let user;
let password;

do{
    user = window.prompt("Enter your name");
    password = window.prompt("Enter your password");

    if(name === "myName" && password === "myPassword"){
        loggedIn = true;
        console.log("You are logged in!");
    }
    else{
        console.log("Invalid credentials! Please try again.");
    }
}while(!loggedIn)
*/



//for loop
/*
for(let i = 0; i <= 2; i++){ //just incrementing from 0 until we reach 2, one number at a time
    console.log(i);
}

for(let i = 10; i > 0; i--){ //decrementing with message in the end
    console.log(i);
}
console.log("Happy New Year!");

for(let i = 1; i <= 20; i++){
    if(i == 13){
        continue; //this will skip the condition above, in this case "unlucky" 13
        // break; would stop the loop
    }
    else{
        console.log(i);
    }
}
*/


//.checked (+html)
/*
const checkedBox = document.getElementById("checkedBox");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const checkedSubmit = document.getElementById("checkedSubmit");
const checkedSubResult = document.getElementById("checkedSubResult");
const checkedPayResult = document.getElementById("checkedPayResult");

checkedSubmit.onclick = function(){

    if(checkedBox.checked){
        checkedSubResult.textContent = `You are subscribed!`;
    }
    else{
        checkedSubResult.textContent = `You are NOT subscribed!`;
    }

    if(visaBtn.checked){
        checkedPayResult.textContent = `You are paying with Visa`;
    }
    else if(masterCardBtn.checked){
        checkedPayResult.textContent = `You are paying with Master Card`;
    }
    else if(payPalBtn.checked){
        checkedPayResult.textContent = `You are paying with Pay Pal`;
    }
    else{
        checkedPayResult.textContent = `Please select a payment method!`
    }
};
*/



// SWITCH - case instead of else ifs
/*
let day = 3;

switch(day){
    case 1:
        console.log(`It is Monday`);
        break; //do not forget the break though, because if you do not then the "function" will continue from the met condition until the end
    case 2:
        console.log(`It is Tuesday`);
        break;
    case 3:
        console.log(`It is Wednesday`);
        break;
    case 4:
        console.log(`It is Thursday`);
        break;
    case 5:
        console.log(`It is Friday`);
        break;
    case 6:
        console.log(`It is Saturday`);
        break;
    case 7:
        console.log(`It is Sunday`);
        break;
    default:
        console.log(`${day} is not a day!`);
}

let testScore = 12;
let letterGrade;

switch(true){
    case testScore >= 90:
        letterGrade = "A";
        break;
    case testScore >= 80:
        letterGrade = "B";
        break;
    case testScore >= 70:
        letterGrade = "C";
        break;
    case testScore >= 60:
        letterGrade = "D";
        break;
    case testScore >= 50:
        letterGrade = "E";
        break;
    default:
        letterGrade = "Fx";
        break;
}

console.log("You got: " + letterGrade)
*/



//string methods
/*
let userName = "  Sunny  ";
console.log(userName.charAt(1)); //what letter is on a selected position - do not forget, you start at 0!
console.log(userName.indexOf("u")); //on which position does the selected letter appears for the first time?
console.log(userName.length); //how many characters does your variable have?
console.log(userName.trim()); //cuts down unnecessary spaces at the end or in the front
console.log(userName.toUpperCase()); //makes all the letters upper case
console.log(userName.toLowerCase());
console.log(userName.repeat(3)); //repeats it count-times
console.log(userName.startsWith("S")); //returns true or false
console.log(userName.endsWith("y"));
console.log(userName.includes("u"));

let result = userName.startsWith(" ");
if(result){
    console.log("Your username cannot begin with an empty space!");
}
else{
    console.log("Your username is: " + userName);
}

let phoneNumber = "123-456-789";
console.log(phoneNumber.replaceAll("-", "")); //replace something included with something new
console.log(phoneNumber.padStart(15, "0")); //how many characters I want in total, with what characters I want to fill in the gap - in this case in the beginning
console.log(phoneNumber.padEnd(15, "X")); //adds the latter symbol until it is as long as desired

console.log(userName.slice(2, 7)); //picks out a portion of a string from a character at desired position (do not forget you start at 0!) to a character at secondly stated position (exclusively, so I type 7 I actually puck until 7th character exclusively!) and if I will not choose the second position it will just take all remaining characters until the end and if the index is negative (e.g. -1) then you start from the end
let fullName = "My Name"
let firstName = fullName.slice(0, fullName.indexOf(" ")); //from first position to the first time an " " appears
let lastName = fullName.slice(fullName.indexOf(" ") + 1); //from the " " (since it would include the space I need to add 1) until the end (hence why no second number is picked
console.log(firstName);
console.log(lastName);
const email = "sunny@email.cz"
let username = email.slice(0, email.indexOf("@"));
console.log(username);
console.log(userName.trim().charAt(0).toUpperCase() + userName.trim().slice(1).toLowerCase()); //method chaining
*/



//number guessing game
/*
const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt("Guess a number between " + minNum + " and " + maxNum);
    guess = Number(guess);

    if(isNaN(guess) || guess < minNum || guess > maxNum){
        window.alert("Please enter a valid number!");
    }

    else{
        attempts++;
        if(guess > answer){
            window.alert("Too high, try again!");
        }
        else if(guess < answer){
            window.alert("Too low, try again!");
        }
        else{
            window.alert("Correct! You guessed " + answer + ". It took you " + attempts + " attempts!");
            running = false;
        }
    }
}
*/


//functions
/*
function add(x, y){
    let result = x + y;
    return result; //or just return x + y
}
let answer = add(2, 3);
console.log(answer); //or just console.log(add(2, 3));

function isEven(number){
    return number % 2 === 0 ? true : false; // I do not need to type the "true : false" part
}
console.log(isEven(3));

function isValidEmail(email){
    return email.includes("@");
}
console.log(isValidEmail("Sunny@email.cz"));

//arrow
const hello = (name, age) => {console.log("Hello " + name) //variable = (parameters) => what this function should do ... also for multiline statements apply {}
                                console.log(`You are ${age} years old.`)};
hello("Sunny", 31); //call it!!! and don´t forget to add the parameters, if it is empty it will be undefined

const numbers = [1, 2, 3, 4, 5, 6,];
const squares = numbers.map((element) => Math.pow(element, 2));
const evenNums = numbers.filter((element) => element % 2 === 0);
const total = numbers.reduce((accumulator, element) => accumulator + element);
console.log(squares);
console.log(evenNums);
console.log(total);
*/


//temperature conversion program (+html)
/*
const textBox = document.getElementById("textBox");
const toFahr = document.getElementById("toFahr");
const toCel = document.getElementById("toCel");
const result = document.getElementById("result");
let temp;

function convert(){
    if(toFahr.checked){
        temp = Number(textBox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(1) + "°F"; // .toFixed adds a decimal place
    }
    else if(toCel.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + "°C";
    }
    else{
        result.textContent = "Select a unit";
    }
}
*/



//arrays
/*
let fruits = ["apple", "pear", "plum", "banana", "orange", "mango"];
let vegetables = ["carrot", "celery", "potato", "pepper"];

console.log(fruits[1]); //0=first, 1=second, -1=undefined (not the last!), no number=whole list
fruits[0] = "cherry"; //change the value on first position to this new one
fruits[6] = "apple"; //my array has 6 items, so on seventh position isn´t anything, so this adds it to the list
fruits.push("avocado"); //adds this item to the end of the list
fruits.pop(); //removes the last element
fruits.unshift("avocado"); //adds a new item at the first position (the beginning)
fruits.shift(); //removes the first element
console.log(fruits.length); //how many items does this array have
console.log(fruits.indexOf("plum")); //on what position is this particular item, if it returns -1 it means that the item is not on the list (you can make an if statement to change it to print something along the line "this item is not part of this list"
for (let fruit of fruits){   //for(let i = 0; i < fruits.length; i++) >>> console.log(fruits[i]);
    console.log(fruit);
}
console.log(fruits.sort()); //prints the sorted elements in alphabetical order
console.log(fruits.sort().reverse()); //sorted in reversed alphabetical order
console.log([...fruits[1]]); //[...whatever] spreads the element into a list of single characters
console.log([...fruits[1]].join("-")); //.join["something"] ads something to whatever, in this case in spread characters it puts a dash after every single one, then it won´t print it as a list anymore, but rather a string
console.log([...fruits, ...vegetables]); //spreading the array makes the same array, but putting two arrays with this spreader makes an array of the two arrays (i.e. joins them)
let foods = [...fruits, ...vegetables, "eggs", "milk"]; //this of course adds the items to the array too
console.log(foods);

fruits.forEach(capitalize); //callback to the function on the next line using the forEach method (doing the function for every item of the array)
function capitalize(element, index, array){ //element is an item in this array, index is the place in this array the item is in, array is this specific array
    console.log(array[index] = element.charAt(0).toUpperCase() + element.slice(1)); //charAt(0) = first character of the element, toUpperCase=capitalizes this letter, slice(1) = separate from the character on second position
}
*/


/*
//object = {key: value, >>> function()};
const person = {
    firstName: "Sunny",
    lastName: "the First",
    age: 31,
    isEmployed: true,
    sayHello: function(){console.log("Hello there, nice to meet you!")},
    aboutMyself: function() {console.log(`My name is ${this.firstName} ${this.lastName} and I am ${this.age} years old!`)}, //Achtung! "this." keyword DOESN'T WORK WITH ARROW => FUNCTIONS!!!
};
person.sayHello();
person.aboutMyself();

//constructor - a function, that is like a template for many objects with similar attributes and / or methods
function Car(make, model, year, color) {
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color,
    this.drive = function(){console.log(`You drive a ${this.model}.`)} //this. is being used for the values inside a function - instead of person1.name or car1.color you just type this.key
}
const car1 = new Car("Ford", "Focus", 2011, "red");
console.log(car1.color);
car1.drive();

//classes - a cleaner way to work with objects
class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log("Product: " + this.name);
        console.log(`Price: $${this.price.toFixed(2)}`);
    }

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }
}

const salesTax = 0.05;
const product1 = new Product("Shirt", 19.99);
product1.displayProduct();
const total = product1.calculateTotal(salesTax);
console.log(`Total price (with tax): $${total.toFixed(2)}`);
*/


/*
//DOM - Document Object Model
document.title = "CheatSheet"; //the title on the tab
document.body.style.backgroundColor = "hsl(0, 0%, 60%)";

const username = "Sunny";
const welcomeMsg = document.getElementById("welcome-msg");

welcomeMsg.textContent += username === "" ? `Guest` : username;

console.dir(document);
*/








