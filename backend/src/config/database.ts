import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "./index";
import { User } from "../entities/User";
import { Category } from "../entities/Category";
import { Product } from "../entities/Product";
import { Order } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { Payment } from "../entities/Payment";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: config.database.url,
  entities: [User, Category, Product, Order, OrderItem, Payment],
  migrations: ["src/migrations/*.ts"],
  synchronize: false,
  logging: config.database.logging,
});
