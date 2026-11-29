import { useEffect, useState } from "react";
import Cards from "./components/Cards"
import InptBtn from "./components/InptBtn"
import Loading from "./components/Loading"






// 

const BASE_URL=import.meta.env.VITE_API_URL || "https://notesapp-seven-tau.vercel.app/";
console.log(BASE_URL);

function App(){


    
    const [todos,setTodos]=useState([]);
    const [inpt,setInpt]=useState("");
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

// to fetch all todos on initial load
    useEffect(()=>{
        const loadTodos=async ()=>{
            try{
                setError("");
                const res=await fetch(`${BASE_URL}access-todo`);
                const json=await res.json();
                if(!res.ok){
                    throw new Error(json.message || "Failed to Load Todos");
                }

                setTodos(Array.isArray(json.data)?json.data:[]);
            }
            catch(err){
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }

        loadTodos();
    },[]);


    // Post create todo

    const handleAddTodo=async ()=>{
        const trimmed=inpt.trim();
        if(!trimmed)return;
        try{
            setError("");
            const res=await fetch(`${BASE_URL}create-todo`,{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({title:trimmed,completed:false})
            });

            const json=await res.json();
            if(!res.ok)throw new Error(json.message || "Failed to create todo");

            setTodos((prev)=>[json.data,...prev]);
            setInpt("");

        }
        catch(err){
            setError(err.message);
        }

    }


    // Mark Complete
    const handleToggleTodo = async (id) => {
        try {
        setError("");
        const res = await fetch(`${BASE_URL}completed-minor-update-todo/${id}`, {
            method: "PATCH",
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to toggle todo");

        setTodos((prev) =>
            prev.map((todo) => (todo._id === id ? json.data : todo))
        );
        } catch (err) {
        setError(err.message);
        }
    };

    // Update Todo
    const handleUpdateTodo=async(id,updatedTitle)=>{
        try{
            setError("");
            const res=await fetch(`${BASE_URL}major-update-todo/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({title:updatedTitle}),
            });

            const json=await res.json();

            if(!res.ok)throw new Error(json.message || "Failed to update todo");

            setTodos((prev)=>(
                prev.map((todo)=>(
                    todo._id===id?json.data:todo
                ))
            ))
        }
        catch (err) {
            setError(err.message);
        }
        
    }

    // delete Todo
    const handleDeleteTodo=async(id)=>{
        try{
            setError("");
            const res=await fetch(`${BASE_URL}delete-todo/${id}`,{
                method:"DELETE",
            });

            const json= await res.json();
            if(!res.ok) throw new Error(json.message || "Failed to delete todo");

            setTodos((prev)=>(
                prev.filter((todo)=>(todo._id!==id))
            ));

        }
        catch(err){
            setError(err.message);
        }
    }





    return (
        <>
           <div className="min-h-screen bg-neutral-950 text-white pb-12">
                <div className="flex flex-col justify-center items-center gap-8 pt-10 px-4">
                    <h1 className="font-bold font-mono text-5xl" >TodoApp</h1>

                    <InptBtn 
                    placeholder="Write Todo Here"
                    inpt={inpt} 
                    setInpt={setInpt}
                    onAdd={handleAddTodo}
                    />

                    {error && <p className="text-red-400 text-sm">{error}</p>}
                </div>

                <div className="pt-6 w-full">
                    <hr className="border-neutral-800"/>
                </div>


                <div className="flex flex-col justify-center items-center px-4 mt-4">
                    {
                        loading?(
                            <div>
                                <Loading />
                            </div>
                        ): todos.length===0?(<p className="text-neutral-400 mt-6">No todos yet. Add one above!</p>):
                        (
                            todos.map((todo)=>{
                                return(
                                    <Cards
                                        key={todo._id}
                                        data={todo}
                                        onToggle={handleToggleTodo}
                                        onUpdate={handleUpdateTodo}
                                        onDelete={handleDeleteTodo}
                                    />
                                )
                            })
                        )
                    }
                </div>
           </div>
        </>
    )
}

export default App;