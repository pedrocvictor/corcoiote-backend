import express from 'express';

const app = express();

app.use(express.json());

const person = {
    name: 'Pedro',
    age: 22,
    city: 'São Paulo'
};

app.get('/person', (_req, res) => {
    res.status(200).json(person);
});

app.listen(Number(process.env.PORT)); 
