const express = require('express');
const app = express()
const port = 3000

const supabase = require('./configure/supabase');

app.use(express.json());

const animals = [
    {
        id: 1,
        name: "John Doe",
        animal: "Sheep"
    },
    {
        id: 2,
        name: "Jane Doe",
        animal: "Cow"
    }
]

const validateAnimal = (body) => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return 'Request body must be a valid object';
    }

    if (!body.name || typeof body.name !== 'string' || !body.name.trim()) {
        return 'Name must be a non-empty string';
    }

    if (!body.animal || typeof body.animal !== 'string' || !body.animal.trim()) {
        return 'Animal must be a non-empty string';
    }

    return null;
};

//Get all animal cards
app.get('/api/animals', async (req, res) => {
    const { data, error } = await supabase
        .from('animals')
        .select('*');

    if (error) {
        return res.status(500).json({
            message: 'Failed to fetch animals',
            error: error.message
        });
    }

    res.status(200).json({ animals: data });
});

//Get one animal card
app.get('/api/animals/:id', async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Id must be a positive integer"
        });
    }

    const { data, error } = await supabase
        .from('animals')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return res.status(404).json({
                error: "Animal not found"
            });
        }

        return res.status(500).json({
            error: error.message
        });
    }

    res.status(200).json(data);
});

app.get('/api/test-connection', async (req, res) => {
    const { data, error } = await supabase
        .from('animals')
        .select('*')
        .limit(1);

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.status(200).json({
        message: "Connection to Supabase successful",
        data: data
    });
});

//Create a new animal card, continue from here for the rest of the backend. 
app.post('/api/animals', (req, res) => {

    const validationError = validateAnimal(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const highestId = Math.max(
        0,
        ...animals.map((animal) => animal.id)
    );

    const newId = highestId + 1;

    const newAnimal = {
        id: newId,
        ...req.body
    };

    animals.push(newAnimal);

    res.status(201).json(newAnimal);
});

//Update an existing animal card
app.put('/api/animals/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Id must be a positive integer"
        });
    }

    const animal = animals.find(
        (animal) => animal.id === id
    );

    if (!animal) {
        return res.status(404).json({
            message: "Animal not found"
        });
    }

    const validationError = validateAnimal(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    animal.name = req.body.name;
    animal.animal = req.body.animal;

    res.json(animal);
});

//Delete an animal card
app.delete('/api/animals/:id', (req, res) => {
    const id = Number(req.params.id);

    const animalIndex = animals.findIndex(
        (item) => item.id === id
    );

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID must be a positive integer"
        });
    }

    if (animalIndex === -1) {
        return res.status(404).json({
            message: "Animal not found"
        });
    }

    const deleteAnimal = animals.splice(
        animalIndex,
        1
    );

    res.json({
        message: "Animal deleted successfully",
        data: deleteAnimal[0]
    })
})

app.listen(port, () => {
    console.log(`Port start at http://localhost:${port}`)
})