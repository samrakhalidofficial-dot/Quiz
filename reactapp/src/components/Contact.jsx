// function Contact(){
//     const isLogin = true;
//     if(isLogin == true){
//         return <h1>You are Login</h1>
//     }else{
//         return <h1>Not Login</h1>
//     }
// }

// function Contact(props){
//     if(props.isLogin){
//         return <h1>You are Login</h1>
//     }else{
//         return <h1>Not Login</h1>
//     }
// }

// function Contact(){
//     const isLogin = true;
//     return (
//         <>
//         {isLogin ? <h1>Your are Login</h1>: <h1>Not Login</h1>}
//         </>
//     )
// }

// import { useState } from "react"
// function Contact(){
//     const[login,isLogin]= useState(true);
//     return (
//         <>
//         {login ? <h1>You are Login</h1>: <h2>Not Login</h2>}
//         <button onClick={()=>isLogin(false)}>Log Out</button>
//         </>
//     )
// }

// export default Contact



// import { useState } from "react";

// function Count(){
//     const[count,setCount]= useState(0);
//     return(
//         <>
//         <h1>Count: {count}</h1>
//         <button onClick={()=>setCount(count + 1)}>Increment</button>
//         <button onClick={()=>setCount(count - 1)}>Decrement</button>
//         </>
//     )
// }
// export default Count;

// import { useEffect } from "react";

// function hello(){
//     useEffect(()=>{
//         console.log("...")
//     }, [])
//     return(
//         <>
//         <h1>useEffect</h1>
//         </>
//     )
// }

// export default hello;

// import { useEffect, useState } from "react";

// function users(){
//     const[user,setUser]= useState(0)
//     useEffect(()=>{
//         fetch("https://jsonplaceholder.typicode.com/users/1")
//         .then(res=>res.json())
//         .then(data=>setUser(data))
//     }, []);
//     return (
//         <>
//         <h1>User data</h1>
//         { user ? <h1>{user.name}</h1> : <h1>Loading Data...</h1>}
//         </>
//     )
// }
// export default users



import { useMemo, useState } from "react";

function users(){
    const[count,setCount] = useState(0);

    const calculation = (num)=>{
        console.log("Calculating the Value")
        return num*2
    };
    const result = useMemo(()=>{
        return calculation(count)
    },[count]);

    return (
        <>
        <h1>{result}</h1>
        <button onClick={()=>{setCount(count + 1)}}>Click Here</button>
        </>
    )
}

export default users

















