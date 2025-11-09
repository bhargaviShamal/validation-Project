const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

let users = [];

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/submit', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.render('error', { message: 'All fields are required!' });
  }
  if (password.length < 6) {
    return res.render('error', { message: 'Password must be at least 6 characters long.' });
  }
  users.push({ name, email });
  console.log(users);
  res.render('success', { name });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
