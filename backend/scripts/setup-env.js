#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const envExamplePath = path.join(__dirname, "..", "env.example");
const envPath = path.join(__dirname, "..", ".env");

// Check if .env already exists
if (fs.existsSync(envPath)) {
  console.log("✅ .env file already exists");
  console.log("📝 You can edit it to customize your configuration");
  process.exit(0);
}

// Copy env.example to .env
try {
  fs.copyFileSync(envExamplePath, envPath);
  console.log("✅ Created .env file from env.example");
  console.log("📝 Please edit .env file with your actual configuration values");
  console.log(
    "🔑 Make sure to set strong passwords for ADMIN_PASSWORD and TEST_CUSTOMER_PASSWORD"
  );
  console.log(
    "🗄️  Update DATABASE_URL with your PostgreSQL connection details"
  );
  console.log("💳 Add your Stripe, Cloudinary, and SendGrid API keys");
  console.log("📦 Use 'npm run dev' to start the development server");
} catch (error) {
  console.error("❌ Error creating .env file:", error.message);
  process.exit(1);
}
