import Button from "./Button"
function Cards({data}){
    const BtnTyp=["Done", "Update", "Delete"]
    const {title,completed,createdAt}=data
    return (
        <>
            <div className="text-black bg-white pl-5 flex justify-between pr-5 rounded-3xl m-10 w-screen">
                <div>
                    <div>{createdAt}</div>
                    <div>{title}</div>
                </div>


                <div>
                    {BtnTyp.map((i,ind)=>{
                        return (
                        <Button key={ind} text={i}></Button>
                        )
                    })}
                </div>
                

            </div>
        </>
    )

}

export default Cards;