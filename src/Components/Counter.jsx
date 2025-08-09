import { useState } from "react"
import style from "./Counter.module.css"


const Counter =({Listnumber})=>{
        let [count, setCount] =useState(0)
        let reset=()=>{setCount(0)}
        let [alert, setalert] = useState(" ")
        

        let incre=()=>{
            setCount(count+1)
            setalert("")
        }
        let decre=()=>{
            if(count > 0){
                setCount(count => count - 1)
                setalert("")
            }else{
                    setalert("Negative numbers are not allowed");
            }
            
            
        }
        

        return(
            <div id={style.incdec} >
                <div id={style.buttonrow}>
               <button onClick={incre} id={style.buttoninc}>+</button>
               <h1> {count} </h1>
               <button onClick={decre} id={style.buttondec}>-</button>
               </div>
                {alert && <p style={{color: "red", }}>{alert}</p>}
               <button id={style.listbutton} onClick={() => Listnumber(count)}>Add to List</button>
                <button onClick={reset} id={style.resetbutton}>Reset</button>

            </div>
        )
    
}
export default Counter

