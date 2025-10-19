const connection = require('./connection')
const express = require('express')
const bodyParser = require('body-parser')
const app = express();
const cors = require('cors'); // <-- MUST BE PRESENT

app.use(bodyParser.json())
app.use(cors());

// GET all employees route
app.get('/employees',(req,res)=>{
    connection.query('SELECT * FROM employee',(err,rows)=>{
        if(err){
            console.log(err)
        } else{
            // console.log(rows);

            res.send(rows)
            
        }
    })
})


app.get('/employees/:id',(req,res)=>{
    connection.query('SELECT * FROM employee WHERE id=?',[req.params.id],(err,rows)=>{
        if(err){
            console.log(err)
        } else{
            // console.log(rows);

            res.send(rows)
            
        }
    })
})


// DELETE 
app.delete('/employees/:id',(req,res)=>{
    connection.query('DELETE  FROM employee WHERE id=?',[req.params.id],(err,rows)=>{
        if(err){
            console.log(err)
        } else{
            // console.log(rows);

            res.send(rows)
            
        }
    })
})

// POST
app.post('/employees',(req,res)=>{
    var emp = req.body
    var empData = [emp.name, emp.salary]
    connection.query('INSERT  INTO employee (name,salary) Values(?)',[empData],(err,rows)=>{
        if(err){
            console.log(err)
        } else{
            // console.log(rows);

            res.send(rows)
            
        }
    })
})

// patch
app.patch('/employees',(req,res)=>{
    var emp = req.body
    connection.query('UPDATE employee SET ? WHERE id='+emp.id,[emp],(err,rows)=>{
        if(err){
            console.log(err)
        } else{
            // console.log(rows);

            res.send(rows)
            
        }
    })
})


// put
app.put('/employees',(req,res)=>{
    var emp = req.body
    connection.query('UPDATE employee SET ? WHERE id='+emp.id,[emp],(err,rows)=>{
        if(err){
            console.log(err)
        } else{
            if(rows.affectedRows==0){
                var empData = [emp.name, emp.salary]
                 connection.query('INSERT  INTO employee (name,salary) Values(?)',[empData],(err,rows)=>{
                if(err){
                 console.log(err)
                    } else{
               // console.log(rows);

                      res.send(rows)
            
        }
    })
            }
                else{
                res.send(rows)
            }           
        }
    })
})

app.listen(3001,()=>console.log('Express server is running on port 3001'))







// paste in mysql workbench

// use employeedb;


// CREATE TABLE employee(
// id int(11) NOT NULL AUTO_INCREMENT,
// name varchar(45) DEFAULT NULL,
// salary int(11) DEFAULT NULL,
// PRIMARY KEY(id)
// ) ENGINE=InnoDB AUTO_INCREMENT=0 DEFAULT
// CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

// INSERT INTO employee(id,name,salary)
// VALUES(1,'Ram',50000),
// (2,'Shyam',40000),
// (3,'Mohan',45000);

// SELECT * FROM employee;
