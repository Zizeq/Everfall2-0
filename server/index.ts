import express, { type Request, type Response } from 'express'; // <--- Change this line
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Allow React to talk to us
app.use(express.json()); // Allow JSON data

// Define the expected shape of the save body for validation
interface SaveRequestBody {
  slot: number;
  data: unknown; 
}

// 1. A simple test endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({ message: "Connected to Everfall Core" });
});

// 2. A placeholder for saving
app.post('/api/save', (req: Request, res: Response) => {
  const body = req.body as SaveRequestBody; 
  
  if (typeof body.slot !== 'number' || body.slot < 0 || body.slot > 9) {
     res.status(400).json({ status: "error", message: "Invalid slot index" });
     return;
  }

  console.log(`Received Save Data for Slot ${body.slot}:`, body.data);
  res.json({ status: "success", slot: body.slot });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});