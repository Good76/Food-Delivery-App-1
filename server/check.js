const {db}=require('./db');
for(const table of ['categories','restaurants','dishes','ingredients','import_log'])console.log(table,db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get().count);
console.log('Integrity:',db.prepare('PRAGMA integrity_check').get());
