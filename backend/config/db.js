import mongoose from "mongoose";

export const connectDB = async() =>{
    await mongoose.connect('mongodb+srv://Admin:tatheer786@cluster0.2kju0k0.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}
//mongodb+srv://tatheeralam48:<db_password>@cluster0.nkquh.mongodb.net/

