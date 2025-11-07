const express=require('express');

const Router= express.Router();

const{getAllpost}=require('../controller/postController');

Router.get('/post',getAllpost);

module.exports=Router;