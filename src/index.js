import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";


const app = express();
dotenv.config({
  path: "./.env"
});
const PORT = process.env.PORT || 4500;


// Middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));


app.get('/', (req, res)=>{
  res.send("<h1>Api running Successfully</h1>")
});


// API
app.use('/api/v1/auth', userRoutes);

app.listen(PORT, ()=>{
  console.log(`Server running http://localhost:${PORT}`)
  connectDB();
});