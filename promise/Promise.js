// // SYNTAX 1:- THEN , CATCH, FINALLY
// const x=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let error=false
//         if(!error){
//             resolve('resolve is called')
//         }
//         else{
//             reject('reject is called')
//         }
//     },1000)
// })
// x.then(function(str){
//     console.log(str)
// }).catch(function(str){
//     console.log(str)
// }).finally(function(){
//     console.log('work is done')
// })




// // SYNTAX 2:- THEN , CATCH, FINALLY
// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=false;
//         if(!error){
//             resolve({name:"suraj",age:18})
//         }
//         else{
//             reject('reject is called')
//         }
//     },1000)
// })
// .then(function(user){
//     return user.name
// })
// .then(function(name){
//     console.log(name)


// })
// .catch(function(error){
//     console.log(error)
// })
// .finally(function(){
//     console.log("work is done")
// })




// //SYNTAX3:- TRY CATCH
// const a=new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=false
//         if(!error){
//             resolve('resolve is called')
//         }
//         else{
//             reject('reject is called')
//         }
//     },1000)
// })
// async function handle() {
//     try{
//         const response=await a
//         console.log(response)
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// handle()




// // SYNTAX 4:- fetch then,catch,finally
// fetch('https://api.github.com/users/suraj766325')
// .then(function(response){
//     let data=response.json()
//     return data
// })
// .then(function(data){
//     console.log(data)
// })
// .catch(function(err){
//     console.log(err)
// })
// .finally(function(){
//     console.log('work done')
// })




// // SYNTAX 5:- FETCH TRY,CATCH
// async function handle(params) {
//     const respone=fetch('https://api.github.com/users/suraj766325')
//     try{
//         const data=await respone
//         const rep=await data.json()
//         console.log(rep)
//     }
//     catch(err){
//         console.log(err)
//     }
// }
// handle()




async function handle() {
    let respone=fetch('https://api.github.com/users/suraj766325')
    try{
        let data=await respone
        data=await data.json()
        console.log(data)
    }
    catch(error){
        console.log(error)
    }
}
handle()