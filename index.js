require("dotenv").config()
const express = require('express')
const session = require('express-session')
const {checkLoggedIn, bypassLogIn} = require('./midddlewares')
const app = express()
const PORT = process.env.PORT

//configure ejs view engine
app.set('view engine', 'ejs')

//config express to accept form data from the client
app.use(express.urlencoded({ extended: false }))

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: true, 
    saveUninitialized: false,
    name: 'manfra.io',
    cookie: {
        maxAge:10000
    }
}))

app.use((req,res,next)=>{
    res.locals.user = req.session.user
    next()

})

//configure routes
app.get('/',checkLoggedIn,(req,res)=>{
    res.render('home')
})

app.get('/login',bypassLogIn,(req,res)=>{
    res.render('login', {error: null})
})

app.post('/login',(req,res)=>{
    if (req.body.username === 'john' && req.body.password ==='1234'){
        //create session and store user logged details
        req.session.user = { id:1, username:'john', name:'John doe'}

        res.redirect('/')
    }else{
       res.render('login', {error: 'wrong credentials'}) 
    }
})

app.get('/logout',(req,res)=>{
    req.session.destroy()
    res.clearCookie('manfra.io')
    res.redirect('/')
})

app.listen(PORT, ()=> console.log(`server running on port ${PORT}`))