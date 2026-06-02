const express = require('express');
const router = express.Router()
const fs = require('fs')
const path =require('path')

const dbPath = path.join(__dirname, '../data/users.json')


function ReadUsers() {
    const raw = fs.readFileSync(dbPath, 'utf-8')
    return JSON.parse(raw)
}

function saveUsers(users) {
    fs.writeFileSync(dbPath, JSON.stringify(users, null, 2))
}

router.get('/', (req, res) => {
    const users = ReadUsers()
    res.json({
        success: true,
        total: users.length,
        users: users
    })
})


router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id)

    if (!id || id < 0) {
        return res.status(400).json({ error: 'id must be a positive number'})
        }
    const users = ReadUsers()
    const found = users.find(u => u.id === id)

    if (!found) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        })
    }

    res.json({
        success: true,
        user: found
    })
})

router.post('/', (req, res) => {
    const { name, email, age } = req.body

    const missing = []
    if (!name) missing.push('name')
    if (!email) missing.push('email')
    if (!age) missing.push('age')

    if (missing.length > 0) {
        return res.status(400).json({
            error: 'missing required fields',
            missing: missing
        })
    }

    const users = ReadUsers()
    const nextId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
    const newUser = { id: nextId, name, email, age }
    users.push(newUser)
    saveUsers(users)

    res.status(201).json({ success: true, user: newUser })
})

module.exports = router