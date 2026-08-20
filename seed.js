const { initDb, run, get, all } = require('./database');
const bcrypt = require('bcryptjs');

const initialMenuItems = [
  // ===== PASTRIES =====
  {
    name: 'Spring Rolls',
    description: 'Crispy fried wrapper filled with seasoned shredded chicken, cabbage, carrots, and glass noodles.',
    price: 1200,
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/dc/16/b5/dc16b5ef54dc27131fa0f6fe6dd70f2b.jpg',
    badge: 'Hot & Crispy'
  },
  {
    name: 'Cinnamon Rolls',
    description: 'Soft, fluffy rolled pastry swirled with aromatic cinnamon, brown sugar, and rich cream cheese glaze.',
    price: 1500, 
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/e2/78/ac/e278ac617717387bdb2c876e8037d7cb.jpg',
    badge: 'Sweet Treat'
  },
  {
    name: 'Samosa',
    description: 'Golden triangular pastry crust packed with spiced minced meat, green peas, and fragrant herbs.',
    price: 1000,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular'
  },
  {
    name: 'Meat Pie',
    description: 'Flaky, buttery pastry crust filled with savory minced beef, carrots, potatoes, and signature spices.',
    price: 800,
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/32/73/21/32732134fee2f05905366757ca0bd46c.jpg',
    badge: 'Best Seller'
  },
  {
    name: 'Peanut Burgers',
    description: 'Crunchy, candy-coated roasted groundnuts wrapped in a crispy baked dough shell.',
    price: 600,
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/44/e6/52/44e652c543deefa1fe47e97430dee04c.jpg',
    badge: 'Crunchy Snack'
  },
  {
    name: 'Burger',
    description: 'Juicy grilled beef patty with sharp cheddar, crisp lettuce, tomatoes, and house burger sauce in a soft brioche bun.',
    price: 3500,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    badge: 'Chef Special'
  },
  {
    name: 'Egg Rolls',
    description: 'Whole hard-boiled egg encased in sweet, golden-fried bread dough. A satisfying traditional Nigerian street favorite.',
    price: 600,
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/01/c4/ed/01c4edc166bb30020484f6a784a68584.jpg',
    badge: 'Classic'
  },
  {
    name: 'Milky Donuts',
    description: 'Pillowy ring donuts drenched in condensed milk syrup and dusted with creamy milk powder.',
    price: 700,
    category: 'Pastrieshttps://ima',
    image_url: 'https://i.pinimg.com/736x/46/82/ab/4682ab975144583f746a6beff9cbfa62.jpg',
    badge: 'Milky Goodness'
  },
  {
    name: 'Milky Puff Puff',
    description: 'Golden fried dough balls infused with sweet powdered milk and nutmeg. Warm, soft, and extra rich.',
    price: 1000,
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/bc/8d/31/bc8d3121010ddf82a9895561c46a5216.jpg',
    badge: 'Fan Favorite'
  },
  {
    name: 'Chin Chin',
    description: 'Crispy, bite-sized fried dough snack scented with nutmeg and vanilla. Perfectly crunchy.',
    price: 500,
    category: 'Pastries',
    image_url: 'https://i.pinimg.com/736x/30/4a/d9/304ad9003d1944b20d9a7090e387f3b3.jpg',
    badge: 'Crunchy'
  },

  // ===== DRINKS =====
  {
    name: 'Milkshake',
    description: 'Thick, frosty milkshake blended with vanilla ice cream, fresh whole milk, and topped with whipped cream.',
    price: 2500,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    badge: 'Cold & Creamy'
  },
  {
    name: 'Ice Cream',
    description: 'Artisanal scoop of rich ice cream available in vanilla, strawberry, or Belgian chocolate.',
    price: 1800,
    category: 'Drinks',
    image_url: 'https://i.pinimg.com/1200x/60/31/8c/60318c429f97489336c76729b27451b2.jpg',
    badge: 'Indulgent'
  },
  {
    name: 'Yoghurt',
    description: 'Thick, creamy sweetened probiotic yoghurt drink served ice cold.',
    price: 1500,
    category: 'Drinks',
    image_url: 'https://i.pinimg.com/736x/7e/b6/e8/7eb6e835f8b1f85b29b9c6d41b0d04ca.jpg',
    badge: 'Healthy Choice'
  },
  {
    name: 'Kunu Aya',
    description: 'Nutritious traditional tiger nut milk drink infused with dates, coconut, and a touch of ginger.',
    price: 800,
    category: 'Drinks',
    image_url: 'https://i.pinimg.com/736x/6b/e5/ef/6be5ef115d2300caac92cde331b6ef69.jpg',
    badge: 'Traditional'
  },
  {
    name: 'Tamarind Juice',
    description: 'Tangy and refreshing tamarind juice made with fresh tamarind pulp, sugar, and a hint of ginger.',
    price: 800,
    category: 'Drinks',
    image_url: 'https://i.pinimg.com/736x/20/c2/3d/20c23dc139efae125a424f3d9cdb35c2.jpg',
    badge: 'Northern Special'
  },
  {
    name: 'Zobo',
    description: 'Chilled organic hibiscus tea brewed with fresh pineapple juice, ginger, cloves, and mint leaves.',
    price: 600,
    category: 'Drinks',
    image_url: 'https://i.pinimg.com/736x/4a/e7/a3/4ae7a3449acbae5847fafe322f16b975.jpg',
    badge: 'Refreshing'
  }
];

async function seedData() {
  await initDb();

  // Check if existing items need update or reseeding
  const existingMenu = await all('SELECT * FROM menu_items');
  
  // If no items exist, or if items are from old seed (e.g. price < 100 or missing Spring Rolls), clear and re-seed
  const needsReseed = existingMenu.length === 0 || existingMenu.some(item => item.price < 100) || !existingMenu.some(item => item.name === 'Spring Rolls');

  if (needsReseed) {
    console.log('Seeding/updating local Nigerian pastries & drinks menu items...');
    await run('DELETE FROM menu_items');
    for (const item of initialMenuItems) {
      await run(
        `INSERT INTO menu_items (name, description, price, category, image_url, badge, is_available)
         VALUES (?, ?, ?, ?, ?, ?, 1)`,
        [item.name, item.description, item.price, item.category, item.image_url, item.badge]
      );
    }
    console.log(`Successfully seeded ${initialMenuItems.length} Nigerian menu items in Naira.`);
  } else {
    console.log(`Menu items up to date (${existingMenu.length} items present).`);
  }

  // Check if default demo user exists
  const existingUser = await get('SELECT * FROM users WHERE email = ?', ['alex@example.com']);
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('password123', 10);
    await run(
      `INSERT INTO users (name, email, password, phone, is_admin) VALUES (?, ?, ?, ?, ?)`,
      ['Alex Johnson', 'alex@example.com', hashedPassword, '+234 801 234 5678', 0]
    );
    console.log('Default demo user created: alex@example.com / password123');
  }

  // Check if admin user exists
  const existingAdmin = await get('SELECT * FROM users WHERE email = ?', ['admin@biteswift.com']);
  if (!existingAdmin) {
    const hashedAdminPass = await bcrypt.hash('admin123', 10);
    await run(
      `INSERT INTO users (name, email, password, phone, is_admin) VALUES (?, ?, ?, ?, ?)`,
      ['Admin', 'admin@biteswift.com', hashedAdminPass, '+234 800 000 0000', 1]
    );
    console.log('Default admin user created: admin@biteswift.com / admin123');
  } else if (!existingAdmin.is_admin) {
    await run('UPDATE users SET is_admin = 1 WHERE email = ?', ['admin@biteswift.com']);
    console.log('Updated existing admin user with is_admin = 1');
  }

  console.log('Database seeding complete!');
}

if (require.main === module) {
  seedData()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seeding error:', err);
      process.exit(1);
    });
}

module.exports = { seedData };
