const bcrypt = require("bcryptjs");
module.exports = {
   createUser : async function(req,res){
    try {
    const {name,email,password,role} = req.body;
    const newUser = await User.create({name,email,password,role}).fetch();
    return res.status(201).json(newUser)
    }
    catch(error){
        return res.status(400).json({error : "Email already exists or Inavlid Input"});
    }
   },
   getUser : async function(req,res){
    try {
        const user = await User.findOne({id : req.params.id});
        if(!user) return res.status(404).json({error : "User Not Found"});
        return res.json(user);
    }
    catch(error){
        return res.status(500).json({error : "Server Error"});
    }
   },
   updateUser : async function(req,res){
    try {
        const updatedUser = await User.updateOne({id : req.params.id}).set(req.body);
        if(!updatedUser) return res.status(404).json({erro : "User Not Found"});
        return res.json(updatedUser);
    }
    catch(error){
        return res.status(400).json({error : "Inavlid Input"});
    }
   },
   deleteUser : async function(req,res){
    try {
const deletedUser = await User.destroyOne({id : req.params.id});
if(!deletedUser) return res.status(404).json({error : "User Not Found"});
return res.json({message : "User deleted successfully"});
    }
    catch(error) {
        return res.status(500).json({error : "Server Error"});
    }
   },
   listUsers : async function(req,res){
    try {
        const users = await User.find();
        return res.json(users);
    }
    catch(error){
return res.status(500).json({error : "Server Error"});
    }
   } 
};