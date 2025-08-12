const jsonserver =require("json-server")

const fitserver =jsonserver.create()

const middleware = jsonserver.defaults()

const router = jsonserver.router("db.json")

fitserver.use(middleware)
fitserver.use(router)

const PORT =  process.env.PORT || 5000  

fitserver.listen(PORT,()=>{
    console.log(`Port running successfully at port number ${PORT}`);
    
})