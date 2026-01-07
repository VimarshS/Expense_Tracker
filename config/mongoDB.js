// import mongoose from "mongoose";

// const connectDB =async()=>{
//     mongoose.connection.on('connected',()=>console.log("Database Connected ")
//     )
//     await mongoose.connect(`${process.env.MONGODB_URL}/expenseTracker`)
// }

// export default connectDB
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL + "/expenseTracker");


    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1); // Stop the server if DB connection fails
  }
};

export default connectDB;
