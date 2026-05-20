// function About(props){
//     return <h1>About {props.name}</h1>
// }
// export default About


//  import { useCallback, useState } from "react";

// function users(){
//     const[count,setCount]= useState(0);

//     const handle = useCallback(()=>{
//         console.log("Button Clicked");
//     }, []);
//     return (
//         <>
//         <h1>{count}</h1>
//         <button onClick={handle}>Click Here</button>
//         <button onClick={()=>{setCount(count + 1)}}>Increase</button>
//         </>
//     )
// }
// export default users
// import { useCallback, useState } from "react";

// function Users(){
//     const [count, setCount] = useState(0);

//     const handle = useCallback(() => {
//         console.log("Button Clicked");
//     }, []);

//     return (
//         <>
//             <h1>{count}</h1>
//             <button onClick={handle}>Click Here</button>
//             <button onClick={() => setCount(prev => prev + 1)}>Increase</button>
//         </>
//     );
// }

// export default Users


// import { useCallback, useState } from "react";

// function Users() {
//   const [count, setCount] = useState(0);

//   const handle = useCallback(() => {
//     console.log("Button Clicked");
//   }, []);

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={handle}>Click Here</button>
//       <button onClick={() => setCount(prev => prev + 1)}>
//         Increase
//       </button>
//     </>
//   );
// }

// function Users(){

// const items =["Apple","Banana","mango"];
// const contain = items.filter ((items)=>items.toUpperCase().includes("A"));

// const startsWith = items.filter ((items)=>items.toUpperCase().startsWith("a"));

// const endsWith = items.filter ((items)=>items.toUpperCase().endsWith("e"));
// const great=items.filter ((items)=>items.length>5);
// const exact= items.filter ((items)=>items.toLocaleUpperCase()==="MANGO")
// return (
// <>  <h2>Includes Method</h2>
//    {contain.map((items, index)=>(<p key = {index}>{items}</p>))}
//   <h2>StartsWith Method</h2>
//    {startsWith.map((items, index)=>(<p key = {index}>{items}</p>))}
//     <h2>EndsWith Method</h2>
//   {endsWith.map((items, index)=>(<p key = {index}>{items}</p>))}
//   <h2>Length Method</h2>
//    {great.map((items, index)=>(<p key = {index}>{items}</p>))}
//   <h2>toUpperCase</h2>
//   {items.map((items, index)=>(<p key = {index}>{items.toUpperCase()}</p>))}
//     <h2>toLowerCase</h2>
//   {items.map((items, index)=>(<p key = {index}>{items.toLowerCase()}</p>))}
//    <h2>Exact Match</h2>
//   {exact.map((items, index)=> (<p key = {index}> {items}</p>))}
//   </>

// )
// }

// export default Users

















export default Users
