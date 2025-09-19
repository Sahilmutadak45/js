// let todo=[];

// let req=prompt("please enter your request");

// while(true){
//     if(req =="quit"){
//         console.log("quitting app");
//         break;
//     }
//     if(req=="list"){
//         console.log("-------------------");
//         for(i=0; i<todo.length; i++){
//             console.log(i,todo[i]);
//         }
//         console.log("-------------");

//     }else if (req=="add"){
//         let task=prompt("please enter the task the task you want to add");
//         todo.push(task);
//         console.log("task added");
//     }
//     else if(req=="delete"){
//         let idx=prompt("please enter the the task index");
//         todo.splice(idx,1);
//         console.log("task deleted");

//     }
//     else{
//         console.log("worng reauest");
//     }
//      req=prompt("please enter your request");
   

// }



let arr=[1,2,3,4,5,6,2,3];
let num=2;
for(let i=0; i<arr.length;i++){
    if(arr[i]==num){
        arr.splice(i,1);
    }
  

}  console.log(arr);


let number =287152;
let count=0;

let copy=number;

while(copy>0){
    count++;
    copy=Math.floor(copy/10);
}
console.log(count);



