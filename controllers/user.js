const USER = require('../models/user');
const {v4: uuidv4} = require('uuid');
const {setUser} = require('../services/auth');

async function handleUserSignup(req, res) {
    const { username, email, password } = req.body; 
    console.log(username, email, password, "agya");
    await USER.create({
        username,
        email,
        password
    });
    
    res.redirect("/user/login" );
   
}

async function handleUserlogin(req, res) {
    const { email, password } = req.body;
    const user = await USER.findOne({ email, password });
    console.log(user);
    if (!user) return res.render('login', { error: 'Invalid credentials' });
    
    const token = setUser( user);

    res.cookie("uid", token,{

        httpOnly :true,

        path: "/",

        max: 10 *1000,

        

    })

    res.redirect('/ssr');
}

async function handleUserLogout(req, res) {
    const sessionId = req.cookies?.uid;
    if (sessionId) {
        deleteUser(sessionId);
    }
        res.clearCookie('uid');
        return res.redirect("/user/login");
}


module.exports = { handleUserSignup, handleUserlogin, handleUserLogout };