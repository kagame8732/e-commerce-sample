import { config } from "dotenv";
import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";
import { Category } from "../entities/Category";
import { Product } from "../entities/Product";
import * as bcrypt from "bcryptjs";

// Load environment variables
config();

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected for seeding");

    const userRepository = AppDataSource.getRepository(User);
    const categoryRepository = AppDataSource.getRepository(Category);
    const productRepository = AppDataSource.getRepository(Product);

    // Create admin user
    const adminUser = userRepository.create({
      name: process.env.ADMIN_NAME || "Admin User",
      email: process.env.ADMIN_EMAIL || "admin@electronics.com",
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 12),
      role: UserRole.ADMIN,
    });

    const existingAdmin = await userRepository.findOne({
      where: { email: adminUser.email },
    });
    if (!existingAdmin) {
      await userRepository.save(adminUser);
      console.log("Admin user created");
    }

    // Create test customer
    const customerUser = userRepository.create({
      name: process.env.TEST_CUSTOMER_NAME || "Test Customer",
      email: process.env.TEST_CUSTOMER_EMAIL || "customer@test.com",
      password: await bcrypt.hash(
        process.env.TEST_CUSTOMER_PASSWORD || "customer123",
        12
      ),
      role: UserRole.CUSTOMER,
    });

    const existingCustomer = await userRepository.findOne({
      where: { email: customerUser.email },
    });
    if (!existingCustomer) {
      await userRepository.save(customerUser);
      console.log("Test customer created");
    }

    // Create categories
    const categories = [
      { name: "Smartphones" },
      { name: "Laptops" },
      { name: "Tablets" },
      { name: "Headphones" },
      { name: "Cameras" },
    ];

    for (const categoryData of categories) {
      const existingCategory = await categoryRepository.findOne({
        where: { name: categoryData.name },
      });
      if (!existingCategory) {
        const category = categoryRepository.create(categoryData);
        await categoryRepository.save(category);
        console.log(`Category ${categoryData.name} created`);
      }
    }

    // Create sample products
    const smartphones = await categoryRepository.findOne({
      where: { name: "Smartphones" },
    });
    const laptops = await categoryRepository.findOne({
      where: { name: "Laptops" },
    });

    if (smartphones) {
      const smartphoneProducts = [
        {
          name: "iPhone 15 Pro",
          description: "Latest iPhone with A17 Pro chip",
          price: 999.99,
          stock: 50,
          sku: "IPH15PRO-128",
          categoryId: smartphones.id,
          images: [
            {
              publicId: "ecommerce/products/iphone-15-pro",
              secureUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop&crop=center",
            },
          ],
        },
        {
          name: "Samsung Galaxy S24",
          description: "Premium Android smartphone",
          price: 899.99,
          stock: 30,
          sku: "SGS24-256",
          categoryId: smartphones.id,
          images: [
            {
              publicId: "ecommerce/products/samsung-galaxy-s24",
              secureUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop&crop=center",
            },
          ],
        },
      ];

      for (const productData of smartphoneProducts) {
        const existingProduct = await productRepository.findOne({
          where: { sku: productData.sku },
        });
        if (!existingProduct) {
          const product = productRepository.create(productData);
          await productRepository.save(product);
          console.log(`Product ${productData.name} created`);
        }
      }
    }

    if (laptops) {
      const laptopProducts = [
        {
          name: "MacBook Pro 16-inch",
          description: "Professional laptop with M3 chip",
          price: 2499.99,
          stock: 20,
          sku: "MBP16-M3",
          categoryId: laptops.id,
          images: [
            {
              publicId: "ecommerce/products/macbook-pro-16",
              secureUrl: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=800&fit=crop&crop=center",
            },
          ],
        },
        {
          name: "Dell XPS 15",
          description: "High-performance Windows laptop",
          price: 1799.99,
          stock: 25,
          sku: "DXP15-512",
          categoryId: laptops.id,
          images: [
            {
              publicId: "ecommerce/products/dell-xps-15",
              secureUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=800&fit=crop&crop=center",
            },
          ],
        },
      ];

      for (const productData of laptopProducts) {
        const existingProduct = await productRepository.findOne({
          where: { sku: productData.sku },
        });
        if (!existingProduct) {
          const product = productRepository.create(productData);
          await productRepository.save(product);
          console.log(`Product ${productData.name} created`);
        }
      }
    }

    console.log("Seeding completed successfully");
  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await AppDataSource.destroy();
  }
}

seed();
