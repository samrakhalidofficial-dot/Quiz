// function Home(){
//     return <h1>Home Page</h1>;
// }

// export default Home


// import { useState } from "react";

// function Home(){
//     const[Count,setCount]= useState(0);
//     return(
//         <>
//         <h1>{Count}</h1>
//         <button onClick={()=>setCount(Count+1)}>Click Here</button>
//         </>
//     )
// }
// export default Home


// import { useState } from "react";

// function Home(){
//     const[Count,setCount] = useState(0);
//     return(
//         <>
//         <h1>{Count}</h1>
//         <button onClick={()=>setCount(Count+1)}>Click Here</button>
//         </>
//     )
// }
// export default Home

// import { useState } from "react";

// function addCart(props){
//     const[Cart,setCart]= useState([]);
//     const addItem = ()=>{
//         setCart([...Cart,props.item])
//     }
//     const removeItem =()=>{
//         let newCart = [...Cart];
//         newCart.pop();
//         setCart(newCart);

//     }
//     return (
//         <>
//          <h1>Cart: </h1>
//          <p>{Cart.join(", ")}</p>
//         <button onClick={addItem}>Add Item</button>
//         <button onClick={removeItem}>Remove Item</button>
//         </>
       
//     )
// }
// export default addCart


// import { useState } from "react";

// function button(){
//     const[name,setName] = useState("");
//     const handleClick = ()=>{
//         const userName = prompt("Name:")
//         setName(userName);
//     };

//     return(
//         <div>
//         <button onClick={handleClick}>Click Here</button>
//         <h1>{name}</h1>
//         </div>
//     )

// }

// export default button



// function button(){
//     const handleClick = ()=>{
//         const name = prompt("Name");
//         console.log(name);
//     }

//     return(
//         <div>
//             <button onClick={handleClick}>Click Here</button>
//         </div>
//     )
// }
// export default button


// function users(){
//     const items = ["Apple", "Mango", "Banana"];
//     return (
//         <div>
//         {
//             items.map((item, index)=> <p key= {index}>{item}</p>)
//         }
//         </div>
//     ) 
// }
// export default users

function users(){
    const items = ["Apple", "Banana", "Mango"];
    const contain = items.filter((items)=>items.toUpperCase().includes("A"));
    const startsWith = items.filter((items)=>items.toLowerCase().startsWith("a"));
    const endsWith = items.filter((items)=>items.toLowerCase().endsWith("e"));
    const great = items.filter((items)=>items.length>5);
    const  exact = items.filter((items)=>items.toUpperCase() === "MANGO")


    return(
        <div>
            <h2>Includes Method</h2>
            {contain.map((items, index)=>(<p key = {index}>{items}</p>))}
            <h2>StartsWith Method</h2>
            {startsWith.map((items, index)=>(<p key = {index}>{items}</p>))}
            <h2>EndsWith Method</h2>
            {endsWith.map((items, index)=>(<p key = {index}>{items}</p>))}
            <h2>Length Method</h2>
            {great.map((items, index)=>(<p key = {index}>{items}</p>))}
            <h2>toUpperCase</h2>
            {items.map((items, index)=>(<p key = {index}>{items.toUpperCase()}</p>))}
            <h2>toLowerCase</h2>
            {items.map((items, index)=>(<p key = {index}>{items.toLowerCase()}</p>))}
            <h2>Exact Match</h2>
            {exact.map((items, index)=> (<p key = {index}> {items}</p>))}
            

        </div>
    )
}

export default users









