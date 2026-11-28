const mongoose =require("mongoose");

const conn_str=process.env.MONGODB_URL;
// console.log(conn_str);

const connectDB=async ()=>{
    try{
        await mongoose.connect(conn_str);
        console.log("Connected to db successfully");
    }
    catch(err){
        console.log(`There was an error in the db.js${err.message}`);
    }
}

module.exports={connectDB};