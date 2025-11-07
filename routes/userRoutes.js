const express=require('express');

const Router= express.Router();

const{getAlluser,getuserbyId,insertuser,updateuser,deleteuser}=require('../controller/userController');

Router.get('/user',getAlluser);

Router.get('/user/:id',getuserbyId)

Router.post('/insert',insertuser);

Router.put('/update/:id',updateuser);

Router.delete('/delete/:id',deleteuser);


module.exports=Router;