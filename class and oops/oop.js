//EVERYTHING IS OBJECT
// let obj={
//     name:"suraj",
//     age:18
// }
// let str="suraj";
// let arr=[10,20,30];
// Array.prototype.print=function(){
//     for(let ele of this) console.log(ele)
// }
// arr.print()
// for(let ele in obj) console.log(ele,obj[ele]);
// for(let ele in arr) console.log(ele,arr[ele]);
// for(let ele in str) console.log(ele,str[ele]);
// function fun(name,age,marks){
//     this.name=name;
//     this.age=age;
//     this.marks=marks
//     let add=age+marks;
//     console.log(add);
// }
// let x=new fun("suraj",18,20)




// function user(name,age,gender){
//     this.name=name
//     this.age=age
//     this.gender=gender
// }
// user.roll=1
// user.prototype.printname=function(){
//     console.log(this.name)
// }
// user.prototype.printgender=function(){
//     console.log(this.gender)
// }
// const suraj=new user("suraj",18,"male")
// const rohit=new user("rohit",10,"male")
// console.log(user)
// console.log(suraj)
// console.log(rohit)
// suraj.printname()
// suraj.printage()

// Stack:
// +----------------+
// | User ----------|--------------------+
// | suraj ---------|--------------------+
// +----------------+                    |
//                                       v
// Heap:
// +---------------------------------------------+
// | [Function: User]                            |
// | prototype: { sayHello: ƒ, constructor: User }|
// | __proto__: Function.prototype               |
// +---------------------------------------------+

// +---------------------------------------------+
// | suraj                                       |
// | name: "suraj"                               |
// | __proto__: User.prototype  ←──────────────┐ |
// +---------------------------------------------+
//                                              │
// +---------------------------------------------+
// | User.prototype                              |
// | sayHello: ƒ()                               |
// | constructor: User                           |
// | __proto__: Object.prototype                 |
// +---------------------------------------------+



// new keword
// 1) empty object {}
// 2) this={}
// 3) constructor and parameter calls to get arguments in object, prototype of function is pass to object
// 4) return this





// let str="    suraj   "
// String.prototype.truelength=function(){
//     console.log(this.trim().length)
// }
// str.truelength()




////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
// let x=()=>{
//     console.log(this)
// }
// x();


// function setusername(obj,username){
//     obj.username=username
//     console.log("called")
// }
// function setusername(username){
//     this.username=username
// }
// function user(username,email,password){
//     setusername(this,username)
//     // setusername.call(this,username)
//     this.email=email
//     this.password=password
// }
// let suraj=new user("suraj","suraj@gmail.com",123)
// console.log(suraj)






////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////



// class user{
//     constructor(name,age){
//         this.name=name,
//         this.age=age
//     }
//     fun(){
//         console.log(this.name)
//     }
// }
// let suraj=new user('suraj',18);
// console.log(suraj)



// class user{
//     constructor(name){
//         this.name=name
//     }
//     print(){
//         console.log(this.name)
//     }
// }
// class teacher extends user{
//     constructor(name,age,salary){
//         super(name)
//         this.age=age
//         this.salary=salary
//     }
//     greet(){
//         console.log("hello world")
//     }
// }
// let pinki=new teacher("pinki",25,50000)
// pinki.greet()
// pinki.print()


Math.PI=10;
let x=Object.getOwnPropertyDescriptor(Math,'PI');
// console.log(x)
let student={
    name:"suraj",
    age:18,
    marks:100
}
Object.defineProperty(student,'name',{
    configurable:true
})
// delete  student.name
console.table(student)
console.log(Object.getOwnPropertyDescriptor(student,'name'))
