import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config({ silent: true });



const PORT=process.env.PORT ||5000


app.listen(PORT,()=>{
    console.log(`Servidor rodando no http://localhost:${PORT}`)
})
