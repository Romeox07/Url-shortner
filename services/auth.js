const jwt = require('jsonwebtoken');
const secret = "mysecretkey";


 function setUser( user) {
   return jwt.sign({

        _id: user.id,

        email: user.email,

    }, secret,

    {

        expiresIn: 10,

    },)



}


 function getUser(token) {
   
    return jwt.verify(token ,secret)
 }

 function deleteUser(id) {
    sessionIdUserMap.delete(id);
 }

    module.exports = { setUser, getUser, deleteUser };