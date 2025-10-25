import exp from 'express'
const app = exp()

const port = 8080 
app.listen(port,()=> console.log(`server listening on port ${port}`))
app.get('/user',(req,res)=>{
    res.json({message: "all userdata"})
})
app.post('/user',(req,res)=>{
    res.json({message:"user created"})
})