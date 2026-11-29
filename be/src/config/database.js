const mongoose =require("mongoose");


// console.log(conn_str);

const connectDB=async ()=>{
    const conn_str=process.env.MONGODB_URL;
    if(!conn_str){
        throw new Error("MONGODB_URL is not defined in environment variables")
    }


    try{
        await mongoose.connect(conn_str);
        console.log("Connected to db successfully");
    }
    catch(err){
        console.log(`There was an error in the db.js${err.message}`);
    }
}

module.exports={connectDB};