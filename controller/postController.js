const db=require('../config/db');

const getAllpost=(req,res)=>{
    const query="select * from customers";

    db.query(query,(err,result)=>{
        if (err){
            console.log('error frtching customers',err)
        }
        else{
            res.json(result);
        }
    })
}
module.exports={
    getAllpost
}

