import { Request, Response } from 'express';
import { prisma } from '../database/prisma';

// Obtener todos los álbumes
export const getAlbumes = async (req: Request, res: Response) => {
  try {
    const albumes = await prisma.album.findMany({
      include: { canciones: true } // Trae los álbumes con sus canciones
    });
    res.json(albumes);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los álbumes' });
  }
};

// Crear un nuevo álbum
export const createAlbum = async (req: Request, res: Response) => {
  try {
    const { titulo, artista } = req.body;
    const nuevoAlbum = await prisma.album.create({
      data: {
        titulo,
        artista
      }
    });
    res.status(201).json(nuevoAlbum);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el álbum' });
  }
};