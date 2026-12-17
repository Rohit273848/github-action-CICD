import express from "express";

const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    return res.status(200).json({
        message: "hello from the server",
        success: true,
    })
})

app.listen(PORT, () => {
    console.log("server running on " + PORT);
})