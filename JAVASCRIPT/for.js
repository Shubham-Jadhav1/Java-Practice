// let j = 0;
// for (let i = 1; i <= 10; i++) {
//        j = i * 2 + j;
//       console.log(j);
      
// }

// let n = prompt("Enter any number");

// n = parseInt(n);
// for (let i = n; i <= n*10; i = i+n) {
//        console.log(i);
// }

// Guessing Game

// const favMovie = "Premalu";
// let guess = prompt("guess favMovie");

// while((guess != favMovie) && (guess != "quit")) {
//      guess = prompt("Wrong guess! Please try again");
// }

// if (guess == favMovie) {
//     console.log("Cong")
// } else {
//     console.log("You quit");
// }

// let fruits = ["Mango", "Banana", "Apple", "Litchi"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(i, fruits[i]);
// }
// for (let i = fruits.length-1; i >= 0; i--) {
//     console.log(i, fruits[i]);
// }

// let names = [ ["Shubham", 80], ["Jayesh", 88], ["Somesh", 89]];
// for (let i = 0; i < names.length; i++) {
//     console.log(`info of student #${i}`);
//     for (let j = 0; j < names[i].length; j++) {
//         console.log(names[i][j]);
//     } 
// }

// let students = [["Shubham", 88], ["Jayesh", 89], ["Somesh", 90]];
// for(let i = 0; i<students.length; i++) {
//     for (let j = 0; j < students[i].length; j++) {
//         console.log(students[i][j]);
//     }
// }



// let arr = [1,2,3,4,5,6,2,3];
// let num = 2;
// for (let i=0;i<arr.length;i++) { 
//     if(arr[i]==num){
//         arr.splice(i,1);
//     }
// }
// console.log(arr);


// Sum of numbers

// let number=287152;
// let count = 0;
// let copy = number;
// while (copy>0) { 
//     count++;
//     copy=Math.floor(copy/10);
// }
// console.log(count);

// Factorial

// let n = prompt("enter a num");
// let fact = 1;

// for (let i = 1; i <= n; i++) {
//     fact = fact * i;
// }
// console.log(fact);

// let num = 287152;

// let count = num.toString().length;

// console.log("Digit Count:", count);

// let num = 287152;
// let count = 0;

// let temp = num;

// while (temp > 0) {
//     temp = Math.floor(temp/10);
//     count++;
// }

// console.log(count);


// FIND LARGEST NUMBER

// let arr = [2,5,10,4,2,7,1,9]; 
// let largest = 0;
// for (let i=0;i<=arr.length;i++) {
//      if(largest<arr[i]){ 
//         largest=arr[i]; 
//     }
// }
// console.log(largest);


// OBJECT LITERALS

// const students = {
//     name : "Shubham",
//     age : 22,
//     mark : 80
// };
// console.log(students);


// students = {
// name : "Rohit"
// };
// console.log(students);

// const Info = [
//     {
//         name : "shubham",
//         age : 22,
//         city : "Ambajogai"
//     },

//     {
//         name : "Amit",
//         age : 25,
//         city : "Poos"
//     }
// ];


// const dice = Math.floor(Math.random() * 6) + 1;
// console.log(dice);
// function firstDemo() {
//  document.getElementById("demo").innerHTML = "<h1>hii</h1>";
// }

// USES OF FUNCTION

// function add(a, b) {
//     return(3+3) / 2;
// }
// console.log(add());
// add(); 

// function printInfo(name, age) {
//     console.log(`${name}'s age is ${age}`);
// }
// printInfo("Shubham", 22);


// function printTable(n) {
//     for (let i = n; i <= n * 10; i+=n) {
//         console.log(i);
//     }
// }
//  printTable(2);
//  printTable(12);

// function sum(a, b) {
//    return a + b;
// }
// console.log(sum (sum (1, 2), 4));


// SOME OF NATURAL NUMBER

// function sum(n) {
//     let sum1 = 0;
//     for(let i =1; i <= n; i++){
//          sum1 = sum1 + i;
//     }   
//     return sum1;
// }


// CONCATINATION

// let str = ["Hii", "Hello", "!"];
// function concat(str) {
//     let result = "";
//     for(let i = 0; i < str.length; i++) {
//         result+=str[i];
//     }
//     return result;
// }


// GLOBAL AND FUNCTIONAL SCOPE

// let sum = 55; // Global Scope
// function getSum(a, b) {
//     let sum = a + b; // Functional Scope
//     console.log(sum);
// }
// return getSum(2,2);

// let greet = "Hello";       // Global Scope 
// function changeGreet() {
//     let greet = "Namste";     // Function Scope
//     console.log(greet);
//     function innerFunc() {
//         console.log(greet);   // Lexical Scope
//     }
//     innerFunc();
// }
// console.log(greet);
// changeGreet();

// Higher Order Function

// function multiplegreet(func, count) {
//     for(let i = 1; i <= count; i++) {
//          func();
//     }
    
// }

// let greet = function() {
//       console.log("greet");
// }
// multiplegreet(function() {(console.log("Namaste"))} ,10);

// Higher Order Function Return

// function OddorEvenFactory(request) {
//     if (request == "odd") {
//         return function(n) {
//             console.log(!(n%2 == 0));
//         }
        
//     } else if (request == "even") {
//          return function(n) {
//             console.log(n%2 == 0);
//          }
//     } else {
//         console.log("Wrong request");
//     }
// }


// Write a javascript function that returns array elements larger than a number 

// let arr = [2,3,5,7];
// let num = 3;

// function getGreaterNumbers(arr, num) {
//     let result = [];
//     for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > num) {
//         result.push(arr[i]);
//         // console.log(arr[i]);
//     }  
//   } 
//      return result;
// }
//     console.log(getGreaterNumbers(arr, num));
   

// Write a JavaScript function to extract unique characters fromastring. Example:str = “ abcdabcdefgggh” ans=“abcdefgh

// let str = "abcdabcdefgggh";

// function getstr(str) {
//     let result = "";
// for (let i = 0; i < str.length; i++) {
//     let char = str[i];
    
//     if (!result.includes(char)) {
//     result += char;
    
//      }
//    }
//    return result;
//  }
// console.log(getstr(str));


// Qs3.Writea JavaScript function that accepts a list of country names as input and returns the longest country name as output.
// Example:country=["Australia"," Germany","UnitedStatesofAmerica"] output:"UnitedStatesofAmerica"

// let country = ["Australia","Germany","United States of America"];

// function getLongestname(country) {
//      let longest = "";
//      for (let i = 0; i < country.length; i++) {
//         let current = country[i];
//         if (current.length > longest.length) {
//             longest = current;
//         }
//      }
//      return longest;
// }
// console.log(getLongestname(country));


// Qs4.Write a Java Script function to countthenumberofvowelsinaStringargument

// let str = "sgaeiousf";
// function countV(str) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         let char = str[i];

//         if ("aeiou".includes(char)) {
            
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countV(str));

// This Keayword

// const Student = {
//     name : "Shubham",
//     age : 22,
//     Eng : 92,
//     Math : 90,
//     Phy : 91,
//     getAvg() {
//         // console.log(this);
//        let avg = (this.Eng + this.Math + this.Phy)/3
//        console.log(avg);
//     }
// }


// try catch Block

// console.log("hello");
// console.log("hello");
// console.log("hello");
// try {
//    for (let i = 1; i <= 5; i++) {
//     console.log(a);
// }
// } catch (e) {
//     console.log("i is not def");
// }

// console.log("hello");
// console.log("hello");


// Arrow Function

// const sum = (a, b) => {
//     console.log(a + b);
// };

// const cube = (n) => {
//     return n * n* n;
// }

// const pow = (a, b) => {
//     return a**b;
// }


// Implicit Arrow Function

// const sum = (a, b) => (a + b);


// setTimeout Function

// console.log("Apna College");
//  setTimeout(() => {
//     console.log("Dubai");
// }, 4000);
// console.log("Welcome");


//setInterval Functin

// let id = setInterval(() => {
//     console.log("Hello");
// }, 2000)

// console.log(id);


// const student = {
//     name : "Shubham",
//     marks : 90,
//     prop : this, // Global Scope
//     getName : function() {
//        console.log(this);
//        return this.name;
//     },

//     getMarks :() => {
//       console.log(this);
//        return this.marks;
//     },

//     getInfo : function() {
//         setTimeout(() => {
//             console.log(this);
            
//         }, 2000);
//     },

// };

// rev array
// let arr = [1,2,3,4];
// let rev =[];
// for (let i = arr.length-1; i >= 0; i--) {
//      rev.push(arr[i]);
// }
// console.log(rev);

// const square = (n) => n*n;
// console.log(square(4));

// const square = (n) => {
//     console.log(n*n);
// }


// let id = setInterval(() => {
//     console.log("HELLO");
// },2000);

// setTimeout(() => {
//     clearInterval(id);
// },10000);


// Calculate Average Of Array

// let arr = [1,2,3,4,5];
// let sum = 0;
// // let avg = 0;
//  const arrayAverage = (arr) => {
//     for (let i = 0; i< arr.length; i++) {
//          sum += arr[i];
//          //avg = sum / arr.length;
//     }
//     console.log(sum/arr.length);
//      //console.log(avg);
//  }
//  arrayAverage(arr);


 
// Is Even Or Odd Using Arrow Function

// const isEven = (n) => {
//    if (n % 2 == 0) {
//     console.log("Even Number");
//    } else {
//     console.log("Odd Number")
//    }
// }
// isEven();
// const isEven = (n) => n % 2 == 0; // in one line

// const object = { 
//     message:'Hello,World!',
//     logMessage() {
//         console.log(this.message);
//     }
// };

 // setTimeout(object.logMessage,1000); // Inside setTimeout this becomes a window or undefined

 

 // Using forEach

//  let arr = [
//  {
//     name : "Shubham",
//     Marks : 90,
//  },
//  {
//     name : "Raj",
//     Marks : 91,
//  },
//  {
//     name : "Shivam",
//     Marks : 92,
//  },
// ];

// arr((students) => {
//     console.log(students.Marks);
// })

// let arr = [1,2,3,4,5];
// let print = function(el) {
//     console.log(el);
// }
// arr.forEach(print);



// map function

// let arr = [1,2,3,4];
// let double = arr.map ((el) => {
//     return el * 2;
// }); 


// filter function 

// let num = [1,2,3,4];

// let even = num.filter((el) => {
//     return el % 2 == 0;
// });


// Every and Some Function

// let num =[1,4,6,8];

// let even = num.every((el) => {
//     return el % 2 == 0;
// });

// let num1 = [1,3,4,5];

// let some = num1.some((el) => {
//     console.log( el % 2 == 0);
// });


// Reduce Function

// let arr = [1,2,3,4];
// let res = arr.reduce((acc, el) => acc + el); 
// console.log(res);
    

// Returns Max Value

 // let arr = [1,2,6,4,9,8,11];

// let max = arr.reduce((max, el) => {
//     if (el > max) {
//         return el; 
//     } else {
//         return max;
//     }
// });
// console.log(max);

// let max = 0;
// for(let i = 0; i <= arr.length; i++) {
//     if (max < arr[i]) {
//         max = arr[i];
//     }
// }
// console.log(max);


// CHECK IF ALL NUMBERS IN OUR ARRAY ARE MULTIPLE OF TEN OR NOT

// let arr = [2,10,20,30,45,43,4,1];
// let res = arr.every((el) => el % 10 == 0);
// console.log(res);

// let min = arr.reduce((min, el) => {
//     if (min < el) {
//         return min;
//     } else {
//         return el;
//     }
// });
// console.log(min);

// function getMin(arr) {
//     let min = arr.reduce((min, el) => {
//     if (min < el) {
//         return min;
//     } else {
//         return el;
//     }
   
// });

// return min(arr);
// }


// Default Parameter

// function sum(a, b= 2) {
//     return a + b;
// }
// sum();


// let num = [1,2,3,4,5];
// let res = [...num];
// let char = [..."Shubham"];


// REST

// function sum(...args) {
//     for (let i = 0; i < args.length; i++) {
//         console.log("You gave us: " , args[i]);
//     }
// }

// function min() {
//     console.log(arguments);
// }


// function min(mes,...args) {
//     console.log("hello");
//     return args.reduce((min, el) => {
//           if (min > el) {
//             return el;
//         } else {
//             return min;
//         }
//     })
// }


// DESTRUCTURING

// let names = ["tony","thor","steve","hulk"];

// let [winner, god, ...others] = names;

// let student = {
//     name : "Shubham",
//     age : 22,
//     username : "shubham@123",
//     password : "jadhav@11"
// };

// let {username,password} = student;



// Square and sum the array elements using the arrow function and then find the average of the array.

//  const arr = [2,4,6];

//  const squared = arr.map(num => num * num);
//  console.log(squared);

//  const sum = squared.reduce((total, squared) => total + squared, 0);
// const average = sum / squared.length;
// console.log(average);

//  const arr = [2,4,6];
// let sum = 0;
// let avg = 0;
// for (let i = 0 ; i < arr.length; i++) {
//      sum = sum + arr[i] * arr[i];
//     avg = sum / arr.length;
// }
//  console.log(avg);


// Create a new array using the map function whose each element is equal to the original element plus 5.

// const arr = [2,3,4,5];
// const add = arr.map(num => num + 5);
// console.log(add);


// Create a new array whose elements are in uppercase of words present in the original array

// let str = ["shubham", "amit"];
// let res = str.map(word => upper.toUpperCase());
// console.log(res);





function double(arr, ...args) {
    const arr1 = args.map(num => num * 2);
       
      return[...arr, ...arr1];
}

double([1,2,3],6,7,8);