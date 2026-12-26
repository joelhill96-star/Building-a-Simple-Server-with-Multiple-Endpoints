// Step 1: Importing the express module
const express = require('express');

// Step 2: Building a REPLICA/Instance of the App
const app = express();

const PORT = 2222;

// Step 3: Creating a route handler for GEt request
app.get('/', function(req, res){
    res.send('Hello! Welcome to Digital Output');

})
app.get('/contact', (req, res) => {
    res.send('Contact Us');

});

app.get('/about', (req, res) =>{
    res.send('About Us');
})

app.listen(PORT, ()=> {
    console.log(`Server running at http://localhost:${PORT}`);
});