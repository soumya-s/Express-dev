const express = require('express');
const app = express();
const md = (req,res,next) => {
    console.log("Middleware executed");
    next();
}   
app.use(md);
app.get('/', (req, res) => {
     console.log("home executed");
    res.send("Hello World"); 
});

app.get('/about', (req, res) => {    
    res.send("About Page");
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
    console.log("http://localhost:3000");
});