import sharp from "sharp";
import path from "path";
import fs from "fs";

const images = [
    {
    input: "public/images/bible-image.jpg",
    output: "public/images/bible-image.webp",
    width: 900,
  },
  {
    input: "public/images/man-reads-bible-male-hands-with-bible-closeup.webp",
    output: "public/images/man-reads-bible.webp",
    width: 900,
  },
  {
    input: "public/images/woman-preaching.jpg",
    output: "public/images/woman-preaching.webp",
    width: 900,
  },
]

async function optimizeImages() {
    for (const image of images) {
        try{
            await sharp(image.input)
            .resize({
                width: image.width,
                withoutEnlargement: true,
            })
            .toFormat("webp")
            .toFile(image.output);
            console.log(`Optimized ${image.input} to ${image.output}`);
        }catch (error) {
            console.error(`Error optimizing ${image.input}:`, error);
        }
    }

    console.log("Image optimization complete.");
}

optimizeImages()