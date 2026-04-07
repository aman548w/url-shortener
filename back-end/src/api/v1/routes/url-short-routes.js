import express from 'express';
import { getAllLinks, getBigURL, urlShort } from '../../../controllers/short-controller.js';
export const shortRoute= express.Router();
shortRoute.post('/short-url',urlShort );
shortRoute.get('/small/:code',getBigURL);
shortRoute.get("/links", getAllLinks);