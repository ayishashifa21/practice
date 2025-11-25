const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4 : uuidv4 } = require('uuid');

const router = express.Router();

const file_path = path.join(__dirname, '../data/students.json');

function readStudents(){
    if(!fs.existsSync(file_path)){
        fs.mkdirSync(path.dirname(file_path), { recursive: true });
        fs.writeFileSync(file_path, '[]');
    }
    return JSON.parse(fs.readFileSync(file_path, 'utf-8') || '[]');
}

function writeStudents(list){
    fs.writeFileSync(file_path, JSON.stringify(list, null, 2));
}

router.get('/api/students', (req, res) => {
    try{
        res.json(readStudents());
    } catch(err){
        res.status(500).json({ message : err.message });
    }
});

router.post('/api/students', (req, res) => {
    try{
        const { name, age, course, year} = req.body;

        if(!name?.trim()) return res.status(400).json({ message : "Name is required" });
        if(!course?.trim()) return res.status(400).json({ message : "Course is required" });
        if(!year || isNaN(year)) return res.status(400).json({ message : "Valid Year is required" });
        if(!age || isNaN(age)) return res.status(400).json({ message : "Valid Age is required" });

        const students = readStudents();
        const newStudents = {
            id : uuidv4(),
            name : name.trim(),
            age : Number(age),
            course : course.trim(),
            year : Number(year),
            status : "active"
        };
        students.push(newStudents);
        writeStudents(students);
        res.status(201).json(newStudents);
    } catch(err){
        res.status(500).json({ message : err.message });
    }
});

module.exports = router;

