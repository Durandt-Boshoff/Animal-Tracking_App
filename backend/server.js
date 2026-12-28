const express = require('express');
const app = express()
const port = 3000

const authenticateUser = require('./middleware/authMiddleware');

app.use(express.json());

const validateAnimal = (body) => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return 'Request body must be a valid object';
    }

    if (typeof body.name_number !== 'string' || !body.name_number.trim()) {
        return 'Name/number must be a non-empty string';
    }

    if (typeof body.animal_type !== 'string' || !body.animal_type.trim()) {
        return 'Animal type must be a non-empty string';
    }

    if (body.animal_breed != null &&
        (typeof body.animal_breed !== 'string' || !body.animal_breed.trim())) {
        return 'Animal breed must be a non-empty string';
    }

    if (body.date_born != null) {
        if (typeof body.date_born !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(body.date_born) ||
            Number.isNaN(Date.parse(body.date_born)) ||
            new Date(body.date_born).toISOString().slice(0, 10) !== body.date_born) {
            return 'Date born must be a valid date in the format YYYY-MM-DD';
        }
    }

    if (body.weight != null) {
        if (typeof body.weight !== 'number' ||
            !Number.isFinite(body.weight) ||
            body.weight<= 0) {
            return 'Weight must be a positive number';
        }
    }

    if (typeof body.owner !== 'string' || !body.owner.trim()) {
        return 'Owner must be a non-empty string';
    }

    return null;
};

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

//Get all animal cards
app.get('/api/animals', authenticateUser, async (req, res) => {
    const { data, error } = await req.supabase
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
app.get('/api/animals/:id', authenticateUser, async (req, res) => {
    const id = req.params.id;

    if (!uuid.test(id)) {
        return res.status(400).json({
            error: "Id must be a valid UUID"
        });
    }

    const { data, error } = await req.supabase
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

//Temporary route to test connection to Supabase
app.get('/api/auth-test', authenticateUser, (req, res) => {
    res.status(200).json({
        message: 'Authentication successful',
        userId: req.user.id
    });
});

//Create a new animal card.
app.post('/api/animals', authenticateUser, async (req, res) => {

    // Validate incoming data
    const validationError = validateAnimal(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    // Insert animal into Supabase
    const { data, error } = await req.supabase
        .from('animals')
        .insert({
            name_number: req.body.name_number,
            animal_type: req.body.animal_type,
            animal_breed: req.body.animal_breed,
            date_born: req.body.date_born,
            weight: req.body.weight,
            owner: req.body.owner,
            user_id: req.user.id
        })
        .select()
        .single();

    // Handle database errors
    if (error) {
        return res.status(500).json({
            message: 'Failed to create animal',
            error: error.message
        });
    }

    // Return successfully created animal
    res.status(201).json({
        message: 'Animal created successfully',
        animal: data
    });
});


//Update an existing animal card
app.put('/api/animals/:id', authenticateUser, async (req, res) => {
    const id = req.params.id;

    if (!uuid.test(id)) {
        return res.status(400).json({
            message: "Id must be a valid UUID"
        });
    }

    const validationError = validateAnimal(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const { data, error } = await req.supabase
        .from('animals')
        .update({
            name_number: req.body.name_number,
            animal_type: req.body.animal_type,
            animal_breed: req.body.animal_breed,
            date_born: req.body.date_born,
            weight: req.body.weight,
            owner: req.body.owner
        })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return res.status(404).json({
                message: "Animal not found"
            });
        }

        return res.status(500).json({
            message: "Failed to update animal",
            error: error.message
        });
    }
    res.status(200).json({
        message: "Animal updated successfully",
        animal: data
    });
});

//Delete an animal card
app.delete('/api/animals/:id', authenticateUser, async (req, res) => {
    const id = req.params.id;

    if (!uuid.test(id)) {
        return res.status(400).json({
            message: "Id must be a valid UUID"
        });
    }

    const { data, error } = await req.supabase
        .from('animals')
        .delete()
        .eq('id', id)
        .select()
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return res.status(404).json({
                message: "Animal not found"
            });
        }

        return res.status(500).json({
            message: "Failed to delete animal",
            error: error.message
        });
    }

    res.status(200).json({
        message: "Animal deleted successfully",
        data: data
    });
});

app.listen(port, () => {
    console.log(`Port start at http://localhost:${port}`)
})