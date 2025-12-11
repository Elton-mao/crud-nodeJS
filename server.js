import express from 'express'; 

const app = express();  
const users =[]; 

app.post('/usurios',(req,res) =>{
   

}); 


app.get('/usuarios', (req,res) => {
   res.send('ok deu bom'); 
     
}); 

app.listen(3000);