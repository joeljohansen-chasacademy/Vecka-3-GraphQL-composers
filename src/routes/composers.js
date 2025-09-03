import express from 'express';
import Composer from '../models/Composer.js';

const router = express.Router();

// GET /composers - Get all composers
router.get('/', async (req, res) => {
  try {
    const composers = await Composer.find();
    res.json(composers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch composers' });
  }
});

// GET /composers/:id - Get a specific composer by ID
router.get('/:id', async (req, res) => {
  try {
    const composer = await Composer.findById(req.params.id);
    if (!composer) {
      return res.status(404).json({ error: 'Composer not found' });
    }
    res.json(composer);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch composer' });
  }
});

// POST /composers - Create a new composer
router.post('/', async (req, res) => {
  try {
		const { name, born, nationality, period } = req.body;

		// Basic validation
		if (!name || isNaN(born)) {
			return res
				.status(400)
				.json({ error: "Name and birth year are required" });
		}

		const composer = new Composer({ name, born, nationality, period });

		const savedComposer = await composer.save();
		res.status(201).json(savedComposer);
	} catch (error) {
    const message = error && typeof error === 'object' && 'message' in error ? error.message : 'Failed to create composer';
    const name = error && typeof error === 'object' && 'name' in error ? error.name : undefined;
    if (name === 'ValidationError') {
      res.status(400).json({ error: message });
    } else {
      res.status(500).json({ error: message });
    }
  }
});

// PUT /composers/:id - Update a composer
router.put('/:id', async (req, res) => {
  try {
    const { name, born, nationality, period } = req.body;
    
    const composer = await Composer.findByIdAndUpdate(
      req.params.id,
      { name, born, nationality, period },
      { new: true, runValidators: true }
    );

    if (!composer) {
      return res.status(404).json({ error: 'Composer not found' });
    }

    res.json(composer);
  } catch (error) {
    const message = error && typeof error === 'object' && 'message' in error ? error.message : 'Failed to update composer';
    const name = error && typeof error === 'object' && 'name' in error ? error.name : undefined;
    if (name === 'ValidationError') {
      res.status(400).json({ error: message });
    } else {
      res.status(500).json({ error: message });
    }
  }
});

// DELETE /composers/:id - Delete a composer
router.delete('/:id', async (req, res) => {
  try {
    const composer = await Composer.findByIdAndDelete(req.params.id);
    
    if (!composer) {
      return res.status(404).json({ error: 'Composer not found' });
    }

    res.json({ message: 'Composer deleted successfully', composer });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete composer' });
  }
});

export default router;


