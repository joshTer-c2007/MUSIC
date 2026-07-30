import { Router } from 'express';
import { getAlbumes, createAlbum } from '../controllers/album.controller';

const router = Router();

router.get('/albumes', getAlbumes);
router.post('/albumes', createAlbum);

export default router;