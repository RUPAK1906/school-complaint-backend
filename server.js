
require('dotenv').config();
// server.js
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors()); // Allow the frontend to talk to us
app.use(express.json()); // Allow us to read JSON data

// CONNECT TO SUPABASE
// PASTE YOUR CREDENTIALS HERE
// OLD WAY (Delete these lines):
// const supabaseUrl = 'https://...';
// const supabaseKey = 'eyJ...';

// NEW WAY (Keep these):
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// 1. ROUTE TO SAVE DATA (The "Submit" Button)
app.post('/submit-complaint', async (req, res) => {
    const { name, age, email, message } = req.body;

    // Ask Supabase to insert the data
    const { data, error } = await supabase
        .from('complaints')
        .insert([{ name, age, email, message }]);

    if (error) {
        res.status(500).json({ error: error.message });
    } else {
        res.json({ success: true, message: "Data saved successfully!" });
    }
});

// 2. ROUTE TO GET DATA (The "View My Response" Button)
app.post('/get-my-complaint', async (req, res) => {
    const { email } = req.body;

    // Ask Supabase to find rows where email matches
    const { data, error } = await supabase
        .from('complaints')
        .select('*')
        .eq('email', email);

    if (error) {
        res.status(500).json({ error: error.message });
    } else {
        res.json(data);
    }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Clerk is ready at http://localhost:${PORT}`);
});