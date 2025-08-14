const express = require('express');
const app = express();

const requestTimeStamp = (req, res, next) => {
    const timeStamp = new Date().toISOString();
    console.log(`${timeStamp} from ${req.method} to ${req.url}`)
    next();
}   
app.use(requestTimeStamp);
app.get('/', (req, res) => {
     console.log("home executed");
    res.send("Hello World"); 
});

app.get('/about', (req, res) => {    
    res.send("About Page");
})
app.get('/userDetails',(req,res)=>{
    res.send("User Details Page");      
    
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
    console.log("http://localhost:3000");
});