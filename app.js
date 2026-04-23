const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectingDB = require("./configDB/dbConfig.js");
const PORT = 5500;
const cors = require("cors")
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/CategoryRoutes.js")

connectingDB();

const app = express();
app.use(express.json());
app.use(cors())

app.use("/users", userRoutes);
app.use("/categories" , categoryRoutes)

///////////
app.listen(PORT, () => console.log(`Server is run ${PORT}`));
