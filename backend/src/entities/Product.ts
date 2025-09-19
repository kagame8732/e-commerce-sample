import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";

export interface ProductImage {
  publicId: string;
  secureUrl: string;
}

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column("text")
  description: string;

  @Column("decimal", { precision: 10, scale: 2 })
  price: number;

  @Column()
  stock: number;

  @Column({ unique: true })
  sku: string;

  @Column("jsonb", { nullable: true })
  images: ProductImage[] | null;

  @Column()
  categoryId: string;

  @ManyToOne("Category", "products")
  @JoinColumn({ name: "categoryId" })
  category: any;

  @OneToMany("OrderItem", "product")
  orderItems: any[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
