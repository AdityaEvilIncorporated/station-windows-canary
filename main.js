const { app } = require('electron');
app.whenReady().then(() => {
  const db = new (require('better-sqlite3'))(':memory:');
  const row = db.prepare('select 1 + 1 as two').get();
  console.log(row.two === 2 ? 'canary-ok' : 'canary-bad');
  app.exit(row.two === 2 ? 0 : 1);
});
