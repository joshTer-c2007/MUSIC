import express from 'express';
import cors from 'cors';
import albumRoutes from './routes/album.routes';

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // Permite recibir datos en formato JSON

// Rutas
app.use('/api', albumRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});