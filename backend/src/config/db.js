import mongoose from "mongoose";
export const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MONGODB SUCCESSFULLY CONNECTED");
  } catch (error) {
    console.error("Error connecting to MONGODB", error);
    process.exit(1);
  }
};
