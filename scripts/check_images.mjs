import fs from 'fs';
import path from 'path';

const img1 = "C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794891277085_c947fc89.png";
const img2 = "C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794891287354_68dec16c.png";

console.log("img1 exists:", fs.existsSync(img1));
console.log("img2 exists:", fs.existsSync(img2));
