const USER = require('../models/user');

async function handleUserSignup(req, res) {
    const { username, email, password } = req.body; 
    console.log(username, email, password, "agya");
    await USER.create({
        username,
        email,
        password
    });
    res.redirect('/login');
   
}

module.exports = { handleUserSignup };