module.exports = {
    attributes: {
        name: {
            type : "string",
            required : true
        },
        email : {
            type : "string",
            required : true,
            isEmail : true
        },
        password : {
            type : "string",
            required : true,
            protect : true, // password not expose itself in API response
        },
        role : {
            type : "string",
            isIn : ["user","admin"],
            defaultsTo : "user" // 
        }
    },

    // Hashing the password by async function
    beforeCreate : async function(user,proceed){
        const bcrypt = require("bcryptjs");
        user.password = await bcrypt.hash(user.password,10);
return proceed();
    }
};