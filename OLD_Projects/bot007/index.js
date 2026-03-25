const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.get('/', (req, res) => {
    res.send('Wellcome');
});

app.post('/msg', (req, res) => {
    const message = req.body;
    console.log(message.prompt);
    res.send('Ok');
});

app.listen(port, () => console.log(`bot007 listening on port ${port}!`));