import fs from 'fs';

// Let's decode PNG chunks or use a simple PNG decoder to find the bounding box
// PNG format: 8 byte signature, then chunks: IHDR, IDAT, IEND...
// Let's see if we have canvas or sharp or jimp, or we can write a tiny decoder or use python!
