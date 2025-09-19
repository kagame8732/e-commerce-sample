import { v2 as cloudinary } from "cloudinary";
import { config } from "dotenv";

config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export class CloudinaryService {
  static async uploadImage(
    file: Express.Multer.File
  ): Promise<{ publicId: string; secureUrl: string }> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "auto",
            folder: "ecommerce/products",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve({
                publicId: result!.public_id,
                secureUrl: result!.secure_url,
              });
            }
          }
        )
        .end(file.buffer);
    });
  }

  static async uploadMultipleImages(
    files: Express.Multer.File[]
  ): Promise<{ publicId: string; secureUrl: string }[]> {
    const uploadPromises = files.map((file) => this.uploadImage(file));
    return Promise.all(uploadPromises);
  }

  static async deleteImage(publicId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.destroy(publicId, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }

  static async deleteMultipleImages(publicIds: string[]): Promise<void> {
    const deletePromises = publicIds.map((publicId) =>
      this.deleteImage(publicId)
    );
    await Promise.all(deletePromises);
  }

  static generateResponsiveImageUrls(publicId: string) {
    return {
      thumbnail: cloudinary.url(publicId, {
        width: 150,
        height: 150,
        crop: "fill",
      }),
      small: cloudinary.url(publicId, {
        width: 300,
        height: 300,
        crop: "fill",
      }),
      medium: cloudinary.url(publicId, {
        width: 600,
        height: 600,
        crop: "fill",
      }),
      large: cloudinary.url(publicId, {
        width: 1200,
        height: 1200,
        crop: "fill",
      }),
    };
  }
}
