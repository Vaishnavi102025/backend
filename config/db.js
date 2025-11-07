const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'customer_db'
})
db.connect((err) => {
    if (err) {
        console.log('Error connecting to database', err);
    }
    else {
        console.log('Connect to database');
    }
})
module.exports=db;