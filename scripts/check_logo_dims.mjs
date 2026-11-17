import fs from 'fs';

const darkPath = "C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794462041406_02228f48.jpg";
const lightPath = "C:/Users/khabibov/.gemini/antigravity/brain/271bf35b-74e9-473c-916c-8d4bda50d6d8/.user_uploaded/media_1794462019324_8294063c.png";

console.log("dark exists:", fs.existsSync(darkPath));
console.log("light exists:", fs.existsSync(lightPath));

// Read PNG header for width and height
const pngBuf = fs.readFileSync(lightPath);
const width = pngBuf.readUInt32BE(16);
const height = pngBuf.readUInt32BE(20);
console.log("PNG width:", width, "height:", height);
