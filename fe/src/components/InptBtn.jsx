function InptBtn({placeholder,inpt, setInpt}){


    const onChange=(e)=>{
        setInpt(e.target.value);
        console.log(e.target.value);
    }

    return (<>
        <div className="text-black">
            <input placeholder={placeholder} 
            id="InptBtn"
            name={inpt}
            onChange={onChange}
            className="bg-white text-center w-100 h-10 rounded-2xl  " type="text" />

            <button 
            className="bg-red-200
                        w-20 h-8 rounded ml-5 hover:bg-red-300 hover:cursor-pointer
            ">Add</button>
        </div>    
    </>)

}

export default InptBtn;