import { useState } from "react";
import Cards from "./components/Cards"
import InptBtn from "./components/InptBtn"


function App(){

    const [data,setData]=useState({
    title:"Hii there",
    completed:false,
    createdAt:"3:37 28-NOV-2026"
})
    
    const [todos,setTodo]=useState([]);
    const [inpt,setInpt]=useState("");

    return (
        <>
            <div className="text-white flex flex-col justify-center items-center gap-8 mt-10">
                <div>
                    <h1 className="font-bold font-mono text-5xl ">TodoApp</h1>
                </div>

                <div>
                    <InptBtn 
                    inpt={inpt}  
                    setInpt={setInpt}
                    placeholder="Write Todo Here"/>
                </div>
                

                
            </div>

            <div className="text-white color-white pt-5 w-screen  "><hr /></div>

            <div className="flex justify-center items-center">
                <Cards data={data} setData={setData}/>
            </div>
        </>
    )
}

export default App;