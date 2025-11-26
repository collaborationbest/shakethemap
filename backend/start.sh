#!/bin/sh
set -e

echo "[start.sh] Initializing database schema..."

# Run TypeORM schema sync to create/update tables
node -e "
const { DataSource } = require('typeorm');
const dataSource = require('./typeorm-cli-data-source.cjs');

async function initSchema() {
  try {
    console.log('[init-schema] Connecting to database...');
    await dataSource.initialize();
    console.log('[init-schema] Connected successfully');

    console.log('[init-schema] Synchronizing schema...');
    await dataSource.synchronize();
    console.log('[init-schema] Schema synchronized successfully');

    await dataSource.destroy();
    console.log('[init-schema] Complete');
  } catch (error) {
    console.error('[init-schema] Error:', error.message);
    process.exit(1);
  }
}

initSchema();
"

echo "[start.sh] Starting application..."
npm run start:prod
