const db=require('../config/db');

exports.getAlluser=(req,res)=>{
    const query="select * from customers";

    db.query(query,(err,result)=>{
        if (err){
            console.log('error fetching customers',err)
        }
        else{
            res.json(result);
        }
    })
}

exports.getuserbyId =(req,res) => {
    const cust_id = req.params.id

    const query="select * from customers where cust_id =?";

    db.query(query, [cust_id], (err, results)=> {
        if(err) {
            console.log('error fetching user by id',err);
    } 
    else{
        res.json(results);
    }

})
}

exports.insertuser =(req, res) => {
    const {cust_name, email} =req.body;

    const query= "insert into customers1 (cust_name, email) values (?,?)";

    db.query(query, [cust_name, email], (err, results) => {
        if (err) {
            console.log('error inserting user',err);
        }
        else {
            res.json({message: 'user inserted successfully',cust_id: results.inserted});
        }
    
    })
}

exports.updateuser = (req,res)=>{
    const cust_id = req.params.id;
    const {cust_name,email}=req.body;

    const query= "update customers1 set cust_name = ?,email =? where cust_id =?";
    db.query(query,[cust_name,email,cust_id],(err,result)=>{
        if (err) {
            console.log('error updating user',err);
        }
        else{
            res.json({message: 'user update successfully'});
        }
    })
}

exports.deleteuser= (req,res) =>{
    const cust_id =req.params.id;
    
     const query="delete from customers1 where cust_id =?";
     db.query(query, [cust_id], (err,results)=> {

     if (err) {
        console.log('error deleting user', err);
     }
     else{
        res.json({message: 'user delete successfully'});
     }
    })
}

