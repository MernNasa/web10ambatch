
// A closure is a function that remembers and accesses variables from its outer scope even after the outer function has completed execution.

function parent(){
    const money=2000
    function child(){
        console.log(money)
    }
    child()
}
parent()
console.log("main code")