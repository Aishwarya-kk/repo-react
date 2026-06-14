const express=require("express");
const app=express();
const port=8000;
const path=require("path");


app.use("view engine","ejs");
app.use("views",path.join(__dirname,"views"));
app.set(express.static(path.join(__dirname,"public")));
app.set(express.urlencoded({extended:true}));



app.listen(port,()=>{
    console.log("server is woking");
})

app.get("/",(req,res)=>{
    res.send("servre is working")
})