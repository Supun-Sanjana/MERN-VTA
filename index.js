import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import noteRoute from './src/Routes/noteRoute.js';
dotenv.config()

const app =express();
app.use(express.json())

app.get('/', (req, res) => {
    res.send("hello get request");

})


mongoose.connect(process.env.MONGODB_URL).then(()=>{
    console.log("database connected");
}).catch((err)=>{
    console.log(err.message);

})

app.use("/note", noteRoute)

const port = process.env.PORT || 4000

app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);
})