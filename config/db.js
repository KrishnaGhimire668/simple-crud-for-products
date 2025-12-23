import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("CONNECTED TO DATABASE");
  } catch (error) {
    console.error(" DB CONNECTION FAILED");
    process.exit(1);
  }
};

export default connectDB;
