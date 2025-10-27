// class user{
//     constructor(name,password){
//         this.name=name,
//         this.password=password
//     }
//     set name(value){
//         this._name=value
//     }
//     get name(){
//         return this._name+"security"
//     }
// }
// let suraj=new user("suraj","123")
// console.log(suraj)
// suraj.name="radha"
// console.log(suraj.name)
// console.log(suraj)



/////////////////////lexical scoping(local, functional , global)
////////////////////Closure scoping
function outer(){
    let username="suraj";
    let inner=function(){
        console.log(username)
    }
    return inner
}
let display=outer()
display()