import express from "express"
import mysql from "mysql2"
import cors from "cors"
import { configDB } from "./configDB.js"

const db=mysql.createConnection(configDB)
const app=express()
app.use(cors())
app.use(express.json())
const port = 8000

app.get("/api/books",(req,resp)=>{
    const sql = "SELECT id,title,author,description,category_id,cover,rating from books order by 2 asc"
    db.query(sql,(err,res)=>{
        if(err){
            console.log(err);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else{
            resp.status(200).send(res)
        }
    })
})

app.get("/api/books/:categId",(req,resp)=>{
    const {categId} = req.params
    const sql = "SELECT books.id,books.title,books.author,books.description,books.category_id,books.cover,books.rating,categories.name from books,categories WHERE books.category_id = categories.id and category_id = ? order by 2 asc;"
    const values=[categId]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({error:"Ilyen békát nem látott senki!"})
        }
        return resp.status(200).send(res)
    })
})

app.get("/api/book/:searchedWord",(req,resp)=>{
    const {searchedWord} = req.params
    const sql = "SELECT id,title,author,description,category_id,cover,rating from books WHERE title like ? or description like ? order by 2 asc;"
    const values=[`%${searchedWord}%`,`%${searchedWord}%`]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({error:"A keresés nem eredményezett találatot!"})
        }
        return resp.status(200).send(res)
    })
})

app.get("/api/categories",(req,resp)=>{
    const sql = "SELECT id, name FROM categories"
    db.query(sql,(err,res)=>{
        if(err){
            console.log(err);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else{
            resp.status(200).send(res)
        }
    })
})

app.post("/api/categories",(req,resp)=>{
    const {name} = req.body
    const sql = "INSERT into categories set name = ?"
    if(name){
        const values=[ name ]
        db.query(sql,values,(err,res)=>{
        if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        return resp.status(200).send({msg:"Sikeres hozzáadás!"})
        })
    }else{
        return resp.status(400).json({error:"Hibás paraméterek!"})
    }
})

app.put("/api/book/:id",(req,resp)=>{
    const {id} = req.params
    const {rating} = req.body
    const sql = "UPDATE books set rating = ? WHERE id = ?"
    if(rating<=5&&rating>=0){
        const values = [rating,id]
        db.query(sql,values,(err,res)=>{
            if(err){
                console.log(err);
                return resp.status(500).json({error:"Adatbázis hiba!"})
            }
            if(res.affectedRows==0){
                return resp.status(400).json({error:"Nem létező ID!"})
            }else{
                return resp.status(200).send({msg:"Sikeres módosítás!"})
            }
        })
    }else {
        return resp.status(400).json({error:"Csak 1 és 5 közötti lehet a megadott érték!"})
    }
})

app.listen(port,()=>console.log(`server listening on port:${port}`))

