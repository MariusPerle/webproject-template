# Template for Monorepo with NestJS Backend

This is a template for a monorepo project using NestJS for the backend.

## Features
NestJs server with:
- Drizzle ORM
  - dockerized PostgreSQL database for local development
  - establishing guidelines for database schema management and migrations
  - drizzle cli integration with nx for seamless database management `nx drizzle <project>`
- Jest for testing
- ESLint for linting
- Prettier for code formatting
- Swagger for API documentation
- Validator and transformer pipe for request validation and transformation

## Setup and change
Add .env file in the root directory with the following content:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dev
DB_USER=postgres
DB_PASSWORD=postgres
```

On development start you want to rename parts of the project

Name of server should be same as name of its directory.

Changes are required at
- `jest.config.ts` - change the `displayName` and the `coverageDirectory`
- `package.json` - change every occurrence of `app` to new name

## Development
1. Fork this repository and clone it to your local machine.
2. Run `npm i` to install dependencies.
3. Run `docker compose up` to start the PostgreSQL database.
4. Run `nx serve app` to start the NestJS server.
5. Run `nx test app` to run tests.
6. Run `nx lint app` to run linter.
7. Delete `apps/app/drizzle` directory
8. Change schema files to your desired structure and run `nx drizzle app generate` to create drizzle folder with migrations.

## Deployment
Running `nx build app` will create a production build of the server in `dist/apps/app`. You can then deploy this directory to your hosting provider. It also contains a `package.json` for installing dependencies do not use root `package.json`.
