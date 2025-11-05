import express from 'express';
import pool from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
// import {jwtTokens} from '';

const router = express.Router();

router.post('/login', async (req, res) => {
    try{
        const { email, password } = req.body;  
        const users = await pool.query('SELECT * FROM users WHERE user_email = $1', [email]);
        if(users.rows.length === 0) return res.status(401).json({ error: 'Email is incorrect' });
    } catch {
        return res.status(500).json({ error: 'Server error' });
    }
})

export default router;