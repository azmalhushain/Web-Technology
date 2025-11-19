import express from 'express';
import data from './game_activity_log.json' with { type: 'json' };
const app = express();
const PORT = 4500;
app.get('/', (req, res) => {
res.json(data);
req.send(req.params);
});
app.listen(PORT, () => {
console.log(`Server is running on http://localhost:${PORT}`);
console.log("jason data captured successfully");
});