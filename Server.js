var express = require("express");

var app = express();

app.get("/", function(request, response){
    response.send("Hello World!");
});

// New route: 
app.get("/profile", function(request, response){
    response.send({
        name: "Pintero, Adrian Joriz G!",
        age: 23,
        profession: "Web Developer Student"
    });
});

app.listen(3000, function(){
    console.log('Server running at http://localhost:3000');
});
