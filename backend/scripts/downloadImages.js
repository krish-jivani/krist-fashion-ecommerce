import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import https from "https";
import http from "http";
import Product from "./models/Product.js";
import { connectDB } from "./config/database.js";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = path.join(__dirname, "public/uploads/products");

// Create directory structure
const createDirStructure = () => {
  const dirs = [
    uploadsDir,
    path.join(uploadsDir, "men"),
    path.join(uploadsDir, "men/topwear"),
    path.join(uploadsDir, "men/bottomwear"),
    path.join(uploadsDir, "men/activewear"),
    path.join(uploadsDir, "women"),
    path.join(uploadsDir, "women/topwear"),
    path.join(uploadsDir, "women/bottomwear"),
    path.join(uploadsDir, "women/dresses"),
    path.join(uploadsDir, "women/activewear"),
    path.join(uploadsDir, "kids"),
    path.join(uploadsDir, "kids/boys"),
    path.join(uploadsDir, "kids/girls"),
    path.join(uploadsDir, "kids/infants"),
  ];

  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  console.log("✅ Directory structure created");
};

// Download image from URL
const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith("https") ? https : http;
    const file = fs.createWriteStream(filepath);

    protocol
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (response) => {
        if (response.statusCode === 200) {
          response.pipe(file);
          file.on("finish", () => {
            file.close();
            resolve();
          });
        } else {
          file.destroy();
          reject(new Error(`HTTP Status: ${response.statusCode}`));
        }
      })
      .on("error", (err) => {
        file.destroy();
        fs.unlink(filepath, () => {}); // Delete incomplete file
        reject(err);
      });
  });
};

// Get subfolder path based on category and subcategory
const getSubfolderPath = (category, subcategory) => {
  if (category === "kids") {
    return path.join(uploadsDir, category, subcategory);
  }
  return path.join(uploadsDir, category, subcategory);
};

// Download all product images
const downloadAllImages = async () => {
  try {
    console.log("🌱 Starting image download process...");
    await connectDB();

    const products = await Product.find();
    console.log(`📦 Found ${products.length} products to process\n`);

    let successCount = 0;
    let errorCount = 0;

    for (const product of products) {
      if (!product.images || product.images.length === 0) {
        console.log(`⏭️  Skipping ${product.name} (no images)`);
        continue;
      }

      const subfolderPath = getSubfolderPath(
        product.category,
        product.subcategory,
        product.subSubcategory
      );

      // Create subfolder if it doesn't exist
      if (!fs.existsSync(subfolderPath)) {
        fs.mkdirSync(subfolderPath, { recursive: true });
      }

      const updatedImages = [];

      for (let i = 0; i < product.images.length; i++) {
        const image = product.images[i];
        if (!image.url || !image.url.startsWith("http")) {
          console.log(`⏭️  Skipping non-URL image: ${image.alt}`);
          updatedImages.push(image);
          continue;
        }

        try {
          // Generate filename
          const ext = image.url.split("?")[0].split(".").pop() || "jpg";
          const filename = `${product.sku}-img-${i + 1}.${ext}`;
          const filepath = path.join(subfolderPath, filename);

          // Skip if already downloaded
          if (fs.existsSync(filepath)) {
            console.log(`✅ Already exists: ${filename}`);
            updatedImages.push({
              ...image,
              url: `/uploads/products/${product.category}/${product.subcategory}/${filename}`,
            });
            continue;
          }

          // Download image
          console.log(`⬇️  Downloading: ${filename}`);
          await downloadImage(image.url, filepath);

          // Update image object with local path
          updatedImages.push({
            ...image,
            url: `/uploads/products/${product.category}/${product.subcategory}/${filename}`,
          });

          console.log(`✅ Downloaded: ${filename}`);
          successCount++;
        } catch (error) {
          console.error(
            `❌ Error downloading image for ${product.name}:`,
            error.message
          );
          errorCount++;
          // Keep original URL if download fails
          updatedImages.push(image);
        }
      }

      // Update product with new image URLs
      product.images = updatedImages;
      await product.save();
      console.log(`✅ Updated ${product.name}\n`);
    }

    console.log("\n📊 Download Summary:");
    console.log(`   ✅ Successfully downloaded: ${successCount}`);
    console.log(`   ❌ Errors: ${errorCount}`);
    console.log("\n✅ Image download completed!");
    console.log("\n📂 Images saved to: backend/public/uploads/products/\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error in image download:", error);
    process.exit(1);
  }
};

// Create directories and start download
createDirStructure();
downloadAllImages();
