
import { useState } from "react";
import Counter from "./Components/Counter"
import ListView from "./Components/ListView";

const App =()=>{
    let [list, setList] = useState([])

    const Listnumber = (number) => {
        setList ([...list, number]);
    };

    const Listreset = () =>{
        setList ([]);   
    }

    const sortingasc = () =>{
        setList([...list].sort((a,b) => a - b));
        
    };
    const sortingdec = () => {
        setList([...list].sort((a,b) => b - a));
    };
    return(
        <div>
            <Counter Listnumber={Listnumber}/>
            <ListView 
            list={list}
            sortingasc={sortingasc}
            sortingdec={sortingdec}
            Listreset = {Listreset}/>           
        </div>
    );
};
export default App;