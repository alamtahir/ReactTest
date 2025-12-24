import { useState } from "react"

  function Counter(){
   const [count ,setCount]= useState(0);
   const [value, setValue]=useState([])

   function increse(){
    setCount(count+1)
    let num=count*2;
    console.log(num)
    setValue([...value,num])
    console.log(value)

   }

   return <>
    <ul>
  {value.map((v, index) => (
    <li key={index}>{v}</li>
  ))}
</ul>

   <button onClick={increse}>+</button>
   
   </>
    


 }
 export default  Counter