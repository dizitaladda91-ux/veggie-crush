import "dotenv/config";
import { defineConfig } from "prisma/config";
import { getPrismaDatabaseUrl } from "./src/lib/database-url.js";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: getPrismaDatabaseUrl(process.env.DATABASE_URL),
  },
});
