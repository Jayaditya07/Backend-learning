const express = require('express')

const app = express()
const notes = []

//  Middleware to read JSON data
app.use(express.json())


app.post("/notes" ,(req,res) => {
    notes.push(req.body)

    res.status(201).json({
        message : "message created successfully"
    })
})

app.get("/notes",(req,res) => {

    res.status(200).json({
        message : "Notes fetched succefully",
        notes: notes
    })
})

app.delete("/notes/:index",(req,res) => {

    const index = req.params.index

    delete notes [index]

    res.status(200).json({
        message: "Message deleted successfully"
    })



})


})





module.exports = app