const bcrypt = require('bcrypt');
const db = require('./config/db');

async function seed() {
    try {
        // Create roles
        await db.promise().query(`
      INSERT IGNORE INTO roles (id, name) VALUES (1, 'ADMIN'), (2, 'GUARD')
    `);
        console.log('✓ Roles created');

        // Hash passwords
        const adminPassword = await bcrypt.hash('admin123', 10);
        const guardPassword = await bcrypt.hash('guard123', 10);

        // Create admin user
        await db.promise().query(`
      INSERT INTO users (name, email, password, role_id, is_active) 
      VALUES ('Admin User', 'admin@test.com', ?, 1, true)
      ON DUPLICATE KEY UPDATE password = ?
    `, [adminPassword, adminPassword]);
        console.log('✓ Admin user created: admin@test.com / admin123');

        // Create guard user
        await db.promise().query(`
      INSERT INTO users (name, email, password, role_id, is_active) 
      VALUES ('Guard User', 'guard@test.com', ?, 2, true)
      ON DUPLICATE KEY UPDATE password = ?
    `, [guardPassword, guardPassword]);
        console.log('✓ Guard user created: guard@test.com / guard123');

        console.log('\n🎉 Seed completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Seed failed:', error);
        process.exit(1);
    }
}

seed();
