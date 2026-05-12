// let name="Noor";
// let subject="Javascript";
// console.log("student Name:",name);
// console.log("Subject:",subject);
// let marks=85;
// let percentage=85.5;
// console.log("Marks:",marks);
// console.log("Percentae:",percentage);

//  let x=10;
//         function showA(){
//             let a=5;
//             console.log("Function Declaration:a=",a);
//         }
// function greet()
// {
//     console.log("Hello");
// }

// const greetExp=function(){
//     console.log("Hello from expression");
// };

// greet();
// greetExp();
// function greet(name){
//     console.log("Hello",name);
// }
// greet("Computer Science");
// greet();
// function student(details){
//     console.log("Name:",details.name);
//     console.log("Roll no.:",details.roll);
//     console.log("Course:",details.course);
// }
// student({
//     name:"Simran",
//     course:"B.E.",
//      roll:101
// });
// function greet(name,msg="Good morning")
// {
//     console.log(msg+" "+name);
// }
// greet("Vaibhav");
// greet("Vaibhav","Welcome");
// function add(){
//     let sum=0;
//     for(let i=0;i< arguments.length;i++){
//         sum+=n
//     }
// }
// function add(...numbers){
//     let sum=0;
//     for(let n of numbers){
//         sum+=n;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20));
// function update(val){
//     val=50;
// }
// let x=10;
// update(x);
// console.log(x);
// function updateArray(arr){
//     arr.push(4);
// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums);
// function factorial(n){
//     if(n===1){
//         return 1;
//     }
//     return n*factorial(n-1);
// }
// console.log(factorial(7));
// function fib(n){
//     return fib(n-1)+fib(n-2);
// }
// function greet(name,callback){
//     console.log("Hello "+ name);
//     callback();
// }
// function sayBye(){
//     console.log("Goodbye");
// }
// greet("Palak",sayBye);

// function outer(){
//     let count=0;

//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// let counter=outer();
// counter();
// counter();
// counter();

// function counter(){
//     let count=0;
//     return {
//         increnemt: function(){
//             count++;
//             console.log(count);},

//             decrement: function(){
//                 count--;
//                 console.log(count);
//             }
//         };
//     }
//     let c=counter();
//     c.increnemt();
//     c.increnemt();
//     c.decrement();
//     console.log(c.count);

// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting +"," + name);
//     };
// }
// let sayHello= greetFactory("Hello");
// let sayHii= greetFactory("Hii");
// sayHello("Angad");
// sayHii("Aryan");

// function createMultiplier(multiplier){
//     return function(number){
//         return number*multiplier;
//     };
// }
// let double= createMultiplier(2);
// let triple= createMultiplier(3);

// console.log(double(5));
// console.log(triple(5));

// let numbers=[1,2,3,4,5];
// let squares=numbers.map(num=>num*num);
// console.log(squares);

// let nmaes=["shouryaa","angel","jagjeet"];
// let upperNames=nmaes.map(name=>name.toUpperCase());
// console.log(upperNames);

// let numbers=[1,2,3,4,5,6];
// let evenNumbers=numbers.filter(num=>num%2===0);
// console.log(evenNumbers);

// let marks=[35,80,60,25,90];
// let passed=marks.filter(mark=>mark>=40);
// console.log(passed);

// let students=[
//     {name:"Nitya",marks:85},
//     {name:"Shyna",marks:35},
//     {name:"Ved",marks:75}
// ];
// let topStudents=students.filter(students=>students.marks>70);
// console.log(topStudents);

// setTimeout(()=>{
//     console.log("welcome!");
// },2000);

// let timer=setTimeout(()=>{
//     console.log("THis will not run");
// },5000);
// clearTimeout(timer)

// let keyName="marks"
// let student={
//     name:"Simran",
//     [keyName]:90
// };
// console.log(student);

// let students=[
//     {name:"Himanshu",marks:60},
//     {name:"Shreya",marks:80},
//     {name:"Nityam",marks:90}
// ];
// console.log(students[0].name);
// students[1].marks=85;
// students[2].grade="A";
// delete students[0].marks;
// console.log(students);

// let numbers=[10,20,30];
// let [a,b,c]=numbers;
// console.log(a);
// console.log(b);
// console.log(c);

// let[x, ,z]=[1,2,3];
// console.log(x);
// console.log(z);

// let numbers=[10,20,30];
// let {[0]:x,[1]:y}=numbers;
// console.log(x);
// console.log(y);

// const numbers=[10,20,30,40,50,60,70];
// const[a,b,...rest]=numbers
// console.log(a);
// console.log(b);
// console.log(rest);

// let firstName="Simran";
// let lastName="Sachdeva";
// [firstName,lastName]=[lastName,firstName];
// console.log(firstName);

// function getValues(){
//     return [1,2,3];
// }
// let [a,b,c]=getValues();
// console.log(a,b,c);

// let person={name:"Alice",age:25,city:"Mumbai"};
// let {name,age}=person;
// console.log(name);
// console.log(age);

// let student={
//     name:"Janit",
//     marks:90
// };
// let {name:studentName,marks:score}=student;
// console.log(studentName);
// console.log(score);

// let student={
//     name:"Akshay"
// };
// let {name,marks=60}=student;
// console.log(name);
// console.log(marks);

// const marks={
//     section1:{alpha:15,beta:16},
//     section2:{alpha:-31,beta:19}
// };
// const {section1:{alpha:alpha1,beta:beta1}}=marks;
// console.log(alpha1,beta1);

// let student={
//     name:"Ritik",
//     adress:{
//         city:"Delhi",
//         pincode:110001
//     }
// };
// let {adress:{city,pincode}}=student;
// console.log(city);
// console.log(pincode);

// let student={
//     name:"Aman",
//     marks:90,
//     age:25
// };
// let {name,...rest}=student;
// console.log(name);
// console.log(rest);

// let obj={name:"John",age:30};
// let jsonString=JSON.stringify(obj);
// console.log(jsonString);

// let jsonData='{"name":"John","age":30}';
// let obj=JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);

// let students=[
//     {name:"Ridhi",marks:80},
//     {name:"Tanu",marks:90},
//     {name:"Parth",marks:70}
// ];
// students.sort((a,b)=>a.name.localeCompare(b.name));
// console.log(students);

// let arr=[1,2,3,4];
// arr.sort(()=>Math.random()-0.5);
// console.log(arr);

// let arr=[10,5,20];
// console.log(Math.min(...arr));
// console.log(Math.max(...arr));

// function myMin(arr){
//     let min=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }
//     return min;
// }
// console.log(myMin([10,5,20]));

// function myMax(arr){
//     let max=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]>max){
//             max=arr[i];
//         }
//     }
//     return max;
// }
// console.log(myMax([10,5,20]));

// let arr=[1,2,3];
// let result=arr.flatMap(x=>[x,x*2]);
// console.log(result);

// let arr=["A","B","C"];
// let result=arr.reduceRight((acc,x)=>acc+x);
// console.log(result);

// let arr=[10,20,30];
// console.log(arr.every(x=>x>5));

// let str="ABC";
// let arr=Array.from(str);
// conso
// 
// let arr=["A","B","C"];
// for(let key of arr.keys()){
//     console.log(key);
// }  

// let arr=["A","B"];
// for(let [i,val] of arr.entries()){
//     console.log(i,val);
// }

// let arr=[1,2,3];
// let newArr=arr.with(1,99);
// console.log(newArr);

  