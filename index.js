const express=require('express');
const app=express();
app.use(express.json());

const products=[{id:1,name:"laptop",price:50000},{id:2,name:"mobile",price:10000},{
    id:3,name:"tv",price:20000},{id:4,name:"fridge",price:30000}];
app.get('/',(req,res)=>{
    res.send("api here ");
});
app.get('/api/products',(req,res)=>{
    
    res.json(products);
});
app.get('/api/products/search/',(req,res)=>{
   const prod= products.find((p)=>p.name==req.query.name);
   res.json(prod);
});
app.get('/api/products/:id',(req,res)=>{
    res.json(products[req.params.id-1]);
});
app.post('/api/products',(req,res)=>{
    products.push(req.body);
    res.json("product added");
});
app.delete('/api/products/:id',(req,res)=>{
    products.splice(req.params.id-1,1);
    res.json("product deleted");
});
app.listen(5000);