import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProductImages1758313185965 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add images to iPhone 15 Pro
    await queryRunner.query(`
            UPDATE products 
            SET images = '[{"publicId":"ecommerce/products/iphone-15-pro","secureUrl":"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop&crop=center"}]'
            WHERE sku = 'IPH15PRO-128'
        `);

    // Add images to Samsung Galaxy S24
    await queryRunner.query(`
            UPDATE products 
            SET images = '[{"publicId":"ecommerce/products/samsung-galaxy-s24","secureUrl":"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop&crop=center"}]'
            WHERE sku = 'SGS24-256'
        `);

    // Add images to MacBook Pro 16-inch
    await queryRunner.query(`
            UPDATE products 
            SET images = '[{"publicId":"ecommerce/products/macbook-pro-16","secureUrl":"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=800&fit=crop&crop=center"}]'
            WHERE sku = 'MBP16-M3'
        `);

    // Add images to Dell XPS 15
    await queryRunner.query(`
            UPDATE products 
            SET images = '[{"publicId":"ecommerce/products/dell-xps-15","secureUrl":"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=800&fit=crop&crop=center"}]'
            WHERE sku = 'DXP15-512'
        `);

    // Add generic placeholder images to any other products that don't have images
    await queryRunner.query(`
            UPDATE products 
            SET images = ('[{"publicId":"ecommerce/products/' || LOWER(sku) || '","secureUrl":"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=800&fit=crop&crop=center"}]')::jsonb
            WHERE images IS NULL OR images = '[]'::jsonb
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove all product images
    await queryRunner.query(`
            UPDATE products 
            SET images = NULL
        `);
  }
}
