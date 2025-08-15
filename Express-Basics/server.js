const express=require("express");


const app=express();

app.get("/",(req,res) =>{

    //1.Data from front end

    //2.DB logic

    //3.Data to frontend
    res.send("API Response")
})


app.get("/car",(req,res) =>{

    //1.Data from front end

    //2.DB logic

    //3.Data to frontend
    res.send("Car API Responses")
})

    
    
app.listen(3000);