const express = require('express');
const db=require('./config/db');

const cors = require('cors');

const useRoutes=require('./routes/userRoutes');
const postRoute=require('./routes/postRoutes');

const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors(
      {
            origin: 'http://localhost:3000',
            methods: ['GET','POST','PUT','patch','DELETE'],
            credentials: true
      }
));

const port =5000;

app.use('/api',useRoutes);
app.use('/api',postRoute);

app.get('./id', (req,res) =>{
      console.log(req.params);
});


// app.get ('/',(req, res) => {
//    res.send('Hello from express server');
// })

app.listen(port , ()=>{
      console.log(`server is running on port ${port}`);
});
