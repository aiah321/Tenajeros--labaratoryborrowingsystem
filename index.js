const express = require('express')
const app = express()

const PORT = 3005


const db = require('./models')


const studentRoutes = require('./routes/student');
const itemRoutes = require("./routes/item");
const borrowingRoutes = require("./routes/borrowing");


app.use(express.json());


app.use("/api/student", studentRoutes);
app.use("/api/item",  itemRoutes);
app.use("/api/borrowing", borrowingRoutes);


db.sequelize.sync().then(()=>{
    app.listen(PORT,
        () => console.log(`Server Running at http://localhost:${PORT}`)

    )
})