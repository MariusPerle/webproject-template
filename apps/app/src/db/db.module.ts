import { Global, Module } from '@nestjs/common';
import { dbProvider, InjectDb } from './db.provider';
import type { DB } from './db.client';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

@Global() // So that, we don't need to import it in every module
@Module({
    providers: [dbProvider],
    exports: [dbProvider],
})
export class DbModule {
    constructor(@InjectDb() private readonly db: DB) {
        // disable auto migrations for production
        if (process.env.NODE_ENV === 'production') return;

        void migrate(this.db, {
            migrationsFolder: `${adjustPath()}apps/app/drizzle`,
            migrationsTable: 'reroll-migrations',
        });
    }
}

export function adjustPath(): string {
    const currentPath = process.cwd();
    const index = currentPath.indexOf('/shakai/');
    if (index === -1) {
        return '';
    }
    currentPath
        .substring(index + '/shakai/'.length)
        .split('/')
        .reduce((result) => {
            return result + '../';
        }, '');
    return currentPath.substring(index + '/shakai/'.length);
}
