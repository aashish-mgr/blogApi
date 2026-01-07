const express = require('express');
const app = express();
const {sequelize,connectDb,} = require('./Db/dbConfig');
app.use(express.json());
const blogRoute = require('./Routes/blogRoute');



//connect to DataBase
connectDb()

app.use('/',blogRoute)



//Migration of Database
sequelize.sync({alter: true}).then(() => {
    console.log("Migration of Database successful")
})


app.listen(3500,() => {
    console.log("app is listening on port 3500");
});