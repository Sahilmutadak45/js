//Arithematic Operators
let a= 10;
let b =5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);
// console.log(a++);
// console.log(++a);
//assignment
//comparison operator
//  let age=16;
//  console.log(age>=18);
 //== equal to
 //!= not equal to


 //comparison for non-numbers
//  'a' >  'A' //false

 //conditional statemeny


let firstName="sahil";
if(firstName ==="sahil"){
   console.log(`Welcome to ${firstName}`);


}

// let color="red";
// if(color==="red"){
//    console.log("stop");
// }
// if(color===yellow){
//    console.log("slow down")
// }



// age=14 ;
// if(age>=18){
//    console.log("you can vote")
// }
// else if (age>=18){
//    console.log("you cannot vote")
// }
// else if(age<=18){
//    console.log("you cannot vote")
// }



// let marks=35;

// if (marks>=80){
//    console.log("A+");
// }
// else if(marks >= 60){
//    console.log("A");
// }
// else if(marks<35){
//    console.log("F");
// }
// else{
//    console.log("P")
// }


// let size="S";
// if(size==="XL"){
//    console.log("price is Rs.250")
// }
// else if(size==="L"){
//    console.log("price is Rs.230")
// }
// else if(size==="M"){
//    console.log("price is Rs.150")
// }
// else {
//    console.log("price is Rs.50")
// }


// let marks =90;

// if (marks>=33){
//    console.log("Pass");
//    if(marks>=80){
//      console.log("Grade 0") ;
//    } else{
//       console.log("Grade A")
//    }

// } else{
//    console.log("Better luck next time");
// }
 
// let str = "abc"
// if((str[0]==='a') && (str.length >= 3)){
//    console.log("good");
// } else{
//       console.log("Bad");
//     }


//     //switch statement 

// let color ="";
// switch(color){
//    case "red":
//       console.log("stop");
//       break;
//    case "yello":
//       console.log("slow");
//       break;
//    case "Green":
//       break;
//    default:
//       console.log("broken light");

// }


// let day="wednesday";
// switch(day){
//    case "monnday":
//       console.log(1);
//       break;

//    case "tuesday":
//       console.log(2);
//        break;
//    case "wednesday":
//       console.log(3);
//       break;
//    case "thu":
//       console.log(4);
//       break;
//    case "fri":
//       console.log(5);
//       break;
//    case "sat":
//       console.log(6);
//       break;
//    case "sumday":
//       console.log(7);
//       break;
// }


//  alert("something is wrong");

//  let firstname =prompt("Enter your name");
//  console.log(firstname);

// let msg="   Hello   "
// let password = prompt("set your password");
// console.log(password.trim ());
  

let name = "Apna college";

let masg="error";
console.log(masg.toUpperCase());

//slice

let msg = "ILoveCoding"; 
// console.log(msg.slice(-1));


//replace
console.log(msg.replace("Love","do"));



//repeat
let str="mango";
console.log(str.repeat(3));


let cars=["audi","bmw","tata"];
console.log(cars.indexOf("bmw"));





//concat=marge 2 array
let primary=["red","yello","blue"];
let secondary=["orange","green"];
primary.concat(secondary);









//array
let student=['sai', 'sahil', 'nioooo'];




//empty array

//  let emArr=[0];
// console.log(emArr);



//
// let sa=prompt("set passWord");
//  let ss=sa.trim();
// console.log(ss);
// // alert("Wrongthing some");



// let msg1= "ILOVECODING";
// console.log(msg1.slice(-5));




/// arrray methode

let msg1="help";
console.log(msg1.toUpperCase());

let name1="sahil";
let name2="sairaj";
console.log(name1.concat(name2));



let name3=["abcjs","njklskkdsmkdnsnd","sdsddss","kkkknk"];
// console.log(name3.reverse());
console.log(name3.slice(1));
console.log(name3.splice(0,1,"grey"));


//sort

let days =["mon","tue","thus"];
console.log(days.sort());

let marks=[99,89,74,35,100]
console.log(marks.sort());
console.log(marks.reverse().indexOf(74));


//array references

let arr1=[1];
let arr2=[1];
let arr3=arr1;



//constant array
const g=[10];

       ///push and pop operation are perform in const 



/// Nested Array

let nums=[[2,4],[3,4],[4,5]];
console.log(nums);


let game=[["X",null,"O"],[null,"x",null],["o",null,"X"]];
console.log(game[0][1]="X");


let aee=[7,9,0,-2];
let n=4;

let s= aee.slice(1,n);
console.log(s);



// let str1=prompt("Please enter a string");
// if (str1.length == 0){
//    console.log("string is empty");
// }else{
//    console.log("string is not empty");
// }

let str2="ApnaCoLLegE";
let idx=3;

if (str2[idx]== str2[idx].toLowerCase())
{
   console.log("character is lowercase");
}else{
   console.log("character is not lowercase");
}

// for (let i=1;i<=5; i++){
//    console.log(i);
// }

// for (let i=5;i>=1;i--){
//    console.log(i);
// }

// for (n=10; n>=1;n=n-3){
//    console.log(n);
// }


//odd number

// for(i=1;i<=15;i=i+2){
//    console.log(i);
// }


//even
// for(n=2;n<=40;n=n+2){
//    console.log(n);
// }

// for(let n=40;n>=2;n=n-2){
//    console.log(n);
// }


// let s1= prompt("Enter the number");
// s1=parseInt(s1);
// for(let b=s1;b<=s1*10;b=b+s1){
//    console.log(b);
// }



//for loop

// for (let i=1;i<=3; i++){
//    console.log(`outer loop ${i}`);
//    for(let j=1;j<=3;j++){
//       console.log(j);
//    }
// }


//while loop

// let i=1;

// while(i<=5){
//    console.log(i);
//    i++;

// }

// let i=5

// while(i>=1){
//    console.log(i);
//    i--;
// }

// let p=0;

// while(p<=20){
//    console.log(p);
//    p=p+2;
// }



//FAVORITE MOVIE GAME


// const favorite ="Pk";
// let guess=prompt("guess my favorite movie")
// while((guess != favorite) && (guess != "quit") ){
//    console.log("wrong guess");
//    guess=prompt("please tye again")

// }
// if(guess == favorite){
//    console.log("congragulations");
// }else{
//    console.log("you quit");
// }


//break 
  

// let i=1;
// while(i<=5)
// {
//    if(i==4){
//       break;
//    }
// console.log(i);
// i++;
// }


// let fruits=["mango","apple","banana","Litchi"];
//  for(let i=0;i<fruits.length;i++){
//    console.log(i,fruits[i]);

//  }
// // fruits.push("pineapple");

// for(let i=fruits.length-1;i>=0;i--){
//    console.log(i,fruits[i]);
// }

//Nested loop and Nested Array

let heroes=[
   ["ironman","spiderman","thor"],
   ["superman","wonder","flash"]
]
for(let i=0; i<heroes.length;i++){
   console.log(heroes[i]);
   for(j=0;j<heroes[i].length;j++){
      console.log(`j=${j},${heroes[i][j]}`);
   }
}  
 
let student1=[["sai",90],["siv",99],["pra",96]];
for(i=0;i<student1.length;i++){
   console.log(`info of student #${i}`);
  
    for(let j=0;j<student1[i].length;j++){
      console.log(student1[i][j]);
    } 
}

let fruits=["mango","apple","banana","Orange"];

for(fruit of fruits){
   console.log(fruit);

}


let superh=[["hulk","batman","spiderman"],["superman","jivan","Ravan"]];

for(list of superh){
   for(names of list){
      console.log(names);
   }
}