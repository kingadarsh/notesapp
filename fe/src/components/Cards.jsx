import { useState } from "react";
import Button from "./Button";


function Cards({data, onToggle, onUpdate, onDelete}){
    // const BtnTyp=["Done", "Update", "Delete"]
    const {_id,title,completed,createdAt}=data;
    
    const [isEditing,setIsEditing]=useState(false);
    const [editTitle, setEditTitle]=useState(title);


    const handleSave= async ()=>{
        const trimmed=editTitle.trim();
        if(!trimmed)return;
        await onUpdate(_id,trimmed);
        setIsEditing(false);
    }


    return (
        <>
            <div className="text-black bg-white pl-5 flex justify-between pr-5 rounded-3xl m-10 w-screen">
                <div>
                    <div>
                        created at: {createdAt?new Date(createdAt).toLocaleString():""}
                    </div>
                    {
                        isEditing?
                        (
                            <input type="text" 
                            value={editTitle} 
                            onChange={(e)=>setEditTitle(e.target.value)}/>
                        ):(
                        <div
                            className={`text-lg font-medium ${
                            completed ? "line-through text-gray-400" : "text-black"
                            }`}
                        >
                            {title}
                        </div>
                        )
                    }
                </div>


                <div className="">
                    {
                        isEditing?(
                            <>
                                <Button text="Save" onClick={handleSave} />
                                <Button text="Cancel" 
                                onClick={()=>{
                                    setEditTitle(title);
                                    setIsEditing(false);
                                } }
                                />
                            </>
                        ):(
                            <>
                                <Button text={completed?"Undo":"Done"} 
                                onClick={()=>onToggle(_id)} />
                                <Button text="Update" onClick={()=>{
                                    setEditTitle(title);
                                    setIsEditing(true);
                                }}/>
                                <Button text="Delete" onClick={()=>onDelete(_id)}/>
                            </>
                        )
                    }

                </div>
                

            </div>
        </>
    )

}

export default Cards;