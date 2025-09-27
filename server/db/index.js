import { Pool } from 'pg';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from 'dotenv';


config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Database {
    static #instance = null;

    constructor() {
        if(Database.#instance) {
            return Database.#instance;
        }

        this.pool = new Pool({
            user: process.env.DB_USER,
            host: process.env.DB_HOST,
            database: process.env.DB_NAME,
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT,
        });

        Database.#instance = this;
    }

    async query(text, params) {
        return this.pool.query(text, params);
    }

    async ensureMigrationsTable() {
        await this.pool.query(`
            CREATE TABLE IF NOT EXISTS migrations (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL UNIQUE,
                applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
    }

    async runMigrations() {
        await this.ensureMigrationsTable();

        const { rows } = await this.pool.query('SELECT name FROM migrations');
        const appliedMigrations = new Set(rows.map(row => row.name));

        // Get all migration files
        const migrationsDir = path.join(__dirname, 'migrations');
        const files = await fs.readdir(migrationsDir);
        const migrationFiles = files.filter(f => f.endsWith('.sql')).sort();

        // Apply pending migrations
        for (const file of migrationFiles) {
            if (!appliedMigrations.has(file)) {
                const filePath = path.join(migrationsDir, file);
                const sql = await fs.readFile(filePath, 'utf8');

                await this.pool.query('BEGIN');
                try {
                    await this.pool.query(sql);
                    await this.pool.query('INSERT INTO migrations (name) VALUES ($1)', [file]);
                    await this.pool.query('COMMIT');
                    console.log(`Migration ${file} applied successfully`);
                } catch (error) {
                    await this.pool.query('ROLLBACK');
                    console.error(`Migration ${file} failed:`, error);
                    throw error;
                }
            }
        }
    }

}

const db = new Database();

export default db.pool;
export const runMigrations = () => db.runMigrations();
