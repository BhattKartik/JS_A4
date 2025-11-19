// Assignment-4

//Question 1
//---------------------------------------------------------------------------------------------------
// let size = Number(prompt("How many numbers you wan to enter"));
// let numArray = [];
// let product = 1;

// for (let i = 0; i < size; i++) {
//         let num = Number(prompt(`Enter the numbers`))
//         numArray.push(num)

//         product = numArray[i] * product;
    
// }
// console.log(product);

// console.log(numArray);
// let result = numArray.reduce((x,curr) => x* curr,1);
// console.log(result);


// -------------------------------------------------------------------------------------------------------
//


// Question 2

// let size = Number(prompt("How many numbers you want to enter"))
// let arr = [];
// let acc = 0;

// for (let i = 0; i < size; i++) {
//     let num = Number(prompt("Enter the number"));

//     arr.push(num);

//     acc = arr[i] + acc 
    
// }

// console.log(acc);


// ------------------------------------------------------------------------------------------------------------
//Question 3

// let size  = Number(prompt("Enter the  size of the array"));
// let arr = [];
// let check = Number(prompt("Enter the nunber we want to check"));
// let count = 0;

// for (let i = 0; i < size; i++) {
//     let num = Number(prompt("Enter the numbers"));
//     arr.push(num);

//     if(check === arr[i]){
//         count++;
//     }


    
// }
// console.log(`The count of ${check} is ${count}`);


//Question 4

// let size = Number(prompt("Enter the size of the array"))
// let arr = []
// let evenArr = [];
// let oddArr = [];

// for (let i = 0; i < size; i++) {
//     let num = Number(prompt("Enter the number"));
//     arr.push(num);

//     if(arr[i] % 2 === 0){

        
//         evenArr.push(arr[i]);
//     }
//     else{
//         oddArr.push(arr[i]);
//     }
    
// }
// let evenResult = evenArr.reduce((x,curr) => x+curr,0)
// console.log(evenResult);

// let oddResult = oddArr.reduce((x,curr) => x+curr,0)
// console.log(oddResult);

// ---------------------------------------------------------------------------------------------------------------------------------
// Question 5

// let size = Number(prompt("Enter the size of array"));
// let arr = [];
// let checkNumber;

// for (let i = 0; i < size; i++) {
//     let num = Number(prompt("Enter the numbers"));
    
//     arr.push(num);
    

// }
// checkNumber = Number(prompt("Enter the number you want to find"));


//     if (arr.includes(checkNumber)) {
//         console.log(`The number is found ${checkNumber}`);
          
        
        
//     }
//     else{
//         console.log(`Not found`);
        
//     }


// -----------------------------------------------------------------------
//Question 6
// let size  = Number(prompt("Enter the size of the array"))

// let number = [];
// let result = []

// for (let i  = 0; i < size; i++) {
    
//         let data = Number(prompt("Enter the number for the array"));
//         number.push(data);

//         if(number[i] >= 18){
//             result.push(number[i]);
//         }
    
// }

// console.log(`The Above 18 are ${result}`);


// ------------------------------------------------------------------------------------------------------------------

//Question 7

// let size = Number(prompt(`Enter the size`));

// let numberArray = [];
// let incrementedArray = [];

// for (let i = 0; i < size; i++) {
//     let data = Number(prompt(`Entert the number`))
//     numberArray.push(data);

//     incrementedArray.push(numberArray[i] + 1);
    

// }

// console.log(incrementedArray);

//--------------------------------------------------------------------------------------------------------
//Question 8

//  let size = Number(prompt(`Enter the size of the array`))

//  let marks = [];

//  for (let i = 0; i < size; i++) {
//         let num = Number(prompt(`Enter the maths marks`));

//         marks.push(num);

//         if(num < 32){
//             console.log(`NO`);
//             break;
            
//         }
//         else{
//             console.log(`Yes`);
//             break;
            
//         }
    
//  }
 
//  ------------------------------------------------------------------------------------------------------------

// Question 9

// let arr  = [3,2,4,1,2,3];











//Question 10

// let arr = [66,33,11,44,66,22,77];;


// //WE HAVE USED BUUBLE SORT TO SORT THE ARRAY IN ASCENDING ORDER
// for (let i = 0; i < arr.length; i++) {

//         for (let j = 0; j < arr.length - 1; j++) {
            
//             if(arr[j] > arr[j+1]){

//                 let temp = arr[j];
//                 arr[j] = arr[j+1];
//                 arr[j+1] = temp;
//             }
            
//         }
    
// }
// console.log(arr);

// console.log(`${arr[0]} ${arr[arr.length-1]}`);













