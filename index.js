import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import generateRoute from "./routes/generateRoute.js"


const app = express();

app.use(cors())
app.use(express.json());

dotenv.config();



app.use("/", generateRoute)

app.get("/", (req, res) => {
    res.json({message: "Welcome to the StudyAI API!"})
})


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})