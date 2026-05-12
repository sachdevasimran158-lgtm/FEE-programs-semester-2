//let attendance=null;
//console.log("Attendance:",attendance);
//let student={
  //  name:"Amna",
    //rollNo:101,
    //course:"B.tech",
    //isPresent:true
//};
//console.log(student);
//console.log("Student Nmae:",student.name);
//let subjects=["Maths","Physics","Javascript"];
//console.log(subjects);
//console.log("First Subbject:",subjects[0]);
//let id=Symbol("studentId");
//console.log(id);
//let bigNumber=12344567876n;
//console.log(bigNumber)
//let value=["subject"];
//console.log(typeof value);
// Sum(10,20);

// function Sum(x,y)
// {
//   console.log(x+y);
// }
// const gfg=()=>{
//   console.log("Hi");
// }
// gfg();
// const square=x=>x*x;
// console.log(square(4));
// const gfg=(x,y,z)=>{
//   console.log(x+y+z)
// }
// gfg(10,20,30);
// function foo(){
//   let b=1;
//   function inner(){
//     return b;
//   }
//   return inner;
// }
// let get_func_inner=foo();
// console.log(get_func_inner());
// console.log(get_func_inner());
// console.log(get_func_inner());
// const student={
//   name:"Bhumi",
//   display:function(){
//     console.log(this.name);
//   }
// }
// let numbers=[1,2,3,4];
// let sum=numbers.reduce(function(total,num){
//   return total+num;
// },0);
// console.log(sum);
// let numbers=[2,3,4];
// let product=numbers.reduce(function(total,num){
//   return total*num;
// },1);
// console.log(product);
// let numbers=[10,5,25,8];
// let max=numbers.reduce(function(a,b){
//   return a>b?a:b;
// });
// console.log(max);

// let fruits=["apple","banana","mango","orange","banana"];
// let count=fruits.reduce(function(acc,fruits){
//   acc[fruits]=(acc[fruits]||0)+1;
//   return acc;
// },{});
// console.log(count);
// let numbers=[1,2,3,4];
// let product=numbers.reduce(function(total,num){
//   return total*num;
// },1);
// console.log(product);

// let numbers=[10,20,55,67];
// let max=numbers.reduce(function(a,b){
//   return a>b?a:b;
// });
// console.log(max);

// let fruits=["apple","banana","orange","grapes","banana","apple"];
// let count=fruits.reduce(function(acc,fruit){
//   acc[fruit]=(acc[fruit]||0)+1;
//   return acc;
// },{});
// console.log(count);

// let numbers=[10,20,30];
// numbers.forEach(function(num){
//   console.log(num);
// });

// let fruits=["apple","banana","grapes"];
// fruits.forEach(function(fruit,index){
//   console.log(index+":"+fruit);
// });

// let numbers=[1,2,3,4,];
// let sum=0;
// numbers.forEach(function(num){
//   sum+=num;
// });

// let marks=[55,60,35,70];
// let hasFailed=marks.some(function(mark){
//   return mark<40;
// });
// console.log(hasFailed);

// let numbers=[10,20,-5];
// let result=numbers.every(num=>num>0);
// console.log(result);

// let students=[
//   {name:"Naman",marks:80},
//   {name:"Riya",marks:56},
//   {name:"Jiya",marks:70}
// ];
// let index=students.findIndex(student=>student.marks>75);
// console.log(index);
// let numbers=[1,5,3];
// let index=numbers.findIndex(num=>num%2==0);
// console.log(index);

// let student={
//   name:"Simran",
//   age:18
// };
// console.log(student["name"]);

// let key="age";
// console.log(student[key]);

// let person={
//   "full name":"Simran Sachdeva"
// };
// console.log(person["full name"]);

// student["age"]=19;
// student["marks"]=70;
// console.log(student["age"]);
// console.log(student["marks"]);
// console.log(student.name);

// student.age = 19;
// student.marks = 70;
// console.log(student.age);
// console.log(student.marks);

// let obj1={a:1};
// let obj2={b:2};
// let merged=Object.assign({},obj1,obj2);
// console.log(merged);

// let obj1={a:1};
// let obj2=Object.assign({},obj1);
// console.log(obj2);

// const obj={a:1};
// Object.assign(obj,{a:2},{b:3});
// console.log(obj);

// const obj={a:1};
// const copy=obj;
// copy.a=5;
// console.log(obj.a);

// let a=[1,2,3,4];
// a.length=0;
// console.log(a);

// setInterval(function(){
//   console.log("Runs every 1 second");
// },1000);

// let items=["potao","apple","litchi","tomato"];
// let str=items.toString();
// console.log(str);

// let prices=[10,20,300];
// let gst=prices.map(p=>p+18);
// console.log(gst);
// let pp=prices.filter(p=>p>=20);
// console.log(pp);
// let total=prices.reduce((sum,m)=>sum+m,0);
// console.log(total);

// let numbers=[2,3,4];
// let product=numbers.reduce(function(total,num){return total*num;},1);
// console.log(product);

// let numbers=[10,5,25,8];
// let max=numbers.reduce(function(a,b){
//   return a>b?a:b;
// });
// console.log(max);

// let fruits=["apple","banana","apple","orange","banana"];
// let count=fruits.reduce(function(acc,fruit){
//   acc[fruit]=()
// })

// var arr=[4,5,6,7].push(8,9,10);
// console.log(arr);

// var arr=[23,3,4,5,67,8,9,98];
// var c=arr.splice(3);
// console.log(arr);

// var arr=[23,3,4,5,67,8,9,98];
// let arr=[1,2,3]
// arr.unshift(0)
// arr.shift();
// console.log(arr);
// let arr=[1,2,3,4];
// let res=arr.slice(1,3);
// arr.splice(1,2);
// console.log(res,arr);

// let arr=[1,2,3];
// let res=arr.flatMap(x=>[x,x*2]);
// console.log(res);

// let arr=[10,20,30];
// console.log(arr.findIndex(x=>x>15));

// let arr=[1,2,3];
// let newArr=arr.with(1,99);
// console.log(arr,newArr);

// let obj={a:1,b:2};
// let res=Object.values(obj);
// console.log(res);

// let obj={a:1};
// let newObj=Object.assign(obj,{b:2});
// console.log(obj);Microsoft.QuickAction.Bluetooth

// let {a=10,b=20}={b:5};
// console.log(a,b);

// let obj={a:1};
// let str=JSON.stringify(obj);
// console.log(typeof str);

// let el=document.createElement("p");
// el.innerText="Helo";

// setTimeout(()=>console.log("hii"),0);
// console.log("hello");

// let fn=debounce(()=>console.log("Run"),1000);
// fn();
// fn();
// // fn();

// let a=5={a:undefined};
// console.log(a);

// let obj={a:1,b:{c:2}};
// let copy=JSON.parse(JSON.stringify(obj));
// copy.b.c=50;
// console.log(obj.b.c);

// var arr=[1,2,3,4,5,6];
// var arr2= arr.map(x=>x*2);
// console.log(arr2);

// var arr=[1,2,3,4,5,6];
// var total=arr.reduce((sum,x)=>sum+x,0);
// console.log(total);

// let fruits=["apple","banana","apple","orange"];
// let count=fruits.reduce(function(acc,fruit){
//   acc[fruit]=(acc[fruit]||0)+1;
//   return acc;
// },{});
// console.log(count);

// let numbers=[10,15,20,55,5];
// let result=numbers.findIndex(num=>num%2==0);
// console.log(result);

// let numbers=[10,20,30];
// let [a,b,c]=numbers;
// console.log(a);
// console.log(b);
// console.log(c);

// let [x,,z]=[1,2,3];
// console.log(x);
// console.log(z);

// let numbers=[10,20,30];
// let{[0]:x,[1]:y}=numbers;
// console.log(x);

// function getValues(){
//   return[1,2,3];
// }
// let [a,b,c]=getValues();
// console.log(a,b,c);

// let fName="Simran";
// let lName="Sachdeva";
// [fName,lName]=[lName,fName];
// console.log(fName,lName);

// let person={name:"Alice",age:25,city:"London"};
// let {name,age}=person;
// console.log(name);

