import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  const num = parseInt(req.body.number);
  const map = {1:'One',2:'Two',3:'Three',4:'Four',5:'Five'};
  if (!map[num]) return res.status(400).json({ message: 'Invalid number' });
  res.json({ message: map[num] });
});

export default router;
