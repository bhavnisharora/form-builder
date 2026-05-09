import { defineConfig } from "drizzle-kit";
 
export default defineConfig({
  schema: "./configs/schema.js",
  out: "./drizzle",
  dialect: 'postgresql',
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_xR0guMcm8fSZ@ep-bold-rain-apksqpua.c-7.us-east-1.aws.neon.tech/neondb?sslmode=require",
  }
});