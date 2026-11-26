const express = require("express");

const app = express();

const taskRoutes = require('./routes/routes');

const PORT = 8000;


app.use(express.json());

app.use('/tasks', taskRoutes);

app.get("/home", (req, res) => {
    res.send("Hello Express");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});