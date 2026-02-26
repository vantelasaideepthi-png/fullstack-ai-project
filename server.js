const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const OpenAI = require("openai");
const app = express();
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.post("/ask", async (req, res) => {
    try{
        const { question } = req.body;
        const response = {
            choices: [
                {
                    message: {
                        content: "This is a mock AI response for interview demonstration."
                    }
                }
            ]
        };
   res.json({
    answer:
response.choices[0].message.content,
   });
 } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
 }
});
const PORT = 5000;
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}
    `);
});