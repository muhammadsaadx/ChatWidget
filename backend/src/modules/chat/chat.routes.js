import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  const { number } = req.body;
  
  // Convert input to number and validate
  const num = parseInt(number);
  
  if (isNaN(num) || num < 1 || num > 5) {
    return res.status(400).json({ message: 'Please send a number between 1 and 5' });
  }

  const numberMap = {
    1: 'One',
    2: 'Two',
    3: 'Three',
    4: 'Four',
    5: 'Five'
  };

  res.json({ message: numberMap[num] });
});

export default router;