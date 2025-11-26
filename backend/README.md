# ShakeTheMap Backend


## Create migration and execute it : 

go in the docker and : 

npx ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli.js migration:generate -d src/data-source.ts src/migrations/Init 

copier le fichier du docker dans le repo 

pour executer la migration, executer ce code dans le docker : 

```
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
```