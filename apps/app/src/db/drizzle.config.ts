import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    dialect: 'postgresql',
    schema: ['./src/db/schema/*.ts'],
    out: './drizzle',
    migrations: {
        table: 'reroll-migrations',
    },
    dbCredentials: {
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'postgres',
        database: 'dev',
        ssl: false,
    },
});
