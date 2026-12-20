import mongoose from "mongoose";

const connectDb = async () => {
    try {
      const connectionInstance =   await mongoose.connect(`${process.env.MONGODB_URI}`)
      if(connectionInstance){
        console.log("MongoDb Connected Successfully !");
        console.log(`Url: ${connectionInstance.connection.host}`);
      }
      else{
        console.log(`Error in connecting the database`)
      }
    } catch (error) {
        console.log(`error : ${error}`);
    }
}

export default connectDb;