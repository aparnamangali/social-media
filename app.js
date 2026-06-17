const express = require('express');
const session = require('express-session');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: true
}));

// Dummy users
let users = [
    { id: 1, name: "Aparna" },
    { id: 2, name: "User2" }
];

// Posts
let posts = [];

// Home
app.get('/', (req, res) => {
    res.render('home', { posts });
});

// Create post
app.post('/post', (req, res) => {
    posts.push({
        id: Date.now(),
        content: req.body.content,
        likes: 0
    });
    res.redirect('/');
});

// Like post
app.get('/like/:id', (req, res) => {
    let post = posts.find(p => p.id == req.params.id);
    post.likes++;
    res.redirect('/');
});

// Profile
app.get('/profile', (req, res) => {
    res.render('profile', { users });
});

app.listen(3000, () => console.log("Running on http://localhost:3000"));