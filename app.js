const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');


const app = express();



app.use(morgan('dev'));
dotenv.config({ path: './config.env' });
if (process.env.NODE_ENV === 'development') {
  console.log(`Mode: ${process.env.NODE_ENV}`);
}





app.get("/favicon.ico", (req, res) => res.status(204));


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
})

app.get('/usre/info', (req, res) => {
  res.send('This is the user info page.');
})
app.use(morgan('dev'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
