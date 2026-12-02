import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// CLI 命令（migrate / studio 等）优先走直连地址，运行时 Prisma Client
// 通过 @prisma/adapter-pg 读取 DATABASE_URL，可继续使用连接池地址。
const datasourceUrl = process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL;

export default defineConfig({
  datasource: {
    url: datasourceUrl ?? '',
  },
});
