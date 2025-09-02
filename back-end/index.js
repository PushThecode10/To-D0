const express = require ("express");
const users = require("./MOCK_DATA.json")
const fs = require("fs")
const app = express();
app.use(express.urlencoded({extended:false}))
//routing
app.use((req,res,next) =>{
  console.log("it is not found")
  next();
})
app.get("/api/user",(req,res) =>{
  return res.json(users)
});
app.post("/api/user",(req,res)=>{
  const body = req.body;  
  const newUser = { ...body, id: users.length + 1 };
  users.push(newUser);
  fs.writeFile("./MOCK_DATA.json",JSON.stringify(users), (err,data) =>{
    return res.status(201).json({status:"success",id:users.length});
  });
});
  app.route("/api/user/:id")
  .get((req,res) =>{
    const id = Number(req.params.id);
    const user= users.find((user) => user.id === id);
    if(user){
      return res.json({fastname:user.first_name,lastname:user.last_name,email:user.email})
    }else{
      res.json("404 not found")
    }
  })
  .patch((req,res) =>{
    const id = Number(req.params.id);
    const userIndex = users.findIndex((user) => user.id === id);
    if(userIndex == -1) return res.json("404 not found");
    users[userIndex] ={...users[userIndex],...req.body};
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
      return res.json({status:"success",update:users[userIndex]})
    })
  })
  .delete((req,res) =>{
    const id = Number(req.params.id);
    const userIndex = users.findIndex((user) => user.id === id);
    if(userIndex == -1) return res.json("404 not found");
    const deleteuser =users.splice(userIndex,1)[0];
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data) =>{
      return res.json({status:"delete",deleteuser})
    });
  });
app.listen(5000, ()=> console.log("server run"))