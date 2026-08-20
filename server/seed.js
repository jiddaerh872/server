const { initDb, run, get, all } = require('./database');
const bcrypt = require('bcryptjs');

const initialMenuItems = [
  // ===== PASTRIES =====
  {
    name: 'Spring Rolls',
    description: 'Crispy fried wrapper filled with seasoned shredded chicken, cabbage, carrots, and glass noodles.',
    price: 1200,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    badge: 'Hot & Crispy'
  },
  {
    name: 'Cinnamon Rolls',
    description: 'Soft, fluffy rolled pastry swirled with aromatic cinnamon, brown sugar, and rich cream cheese glaze.',
    price: 1500,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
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
    image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller'
  },
  {
    name: 'Peanut Burgers',
    description: 'Crunchy, candy-coated roasted groundnuts wrapped in a crispy baked dough shell.',
    price: 600,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1567892320421-1c657571ea4e?auto=format&fit=crop&w=800&q=80',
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
    image_url: 'https://images.unsplash.com/photo-1619221882220-947b3d3c8861?auto=format&fit=crop&w=800&q=80',
    badge: 'Classic'
  },
  {
    name: 'Milky Donuts',
    description: 'Pillowy ring donuts drenched in condensed milk syrup and dusted with creamy milk powder.',
    price: 700,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    badge: 'Milky Goodness'
  },
  {
    name: 'Milky Puff Puff',
    description: 'Golden fried dough balls infused with sweet powdered milk and nutmeg. Warm, soft, and extra rich.',
    price: 1000,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80',
    badge: 'Fan Favorite'
  },
  {
    name: 'Chin Chin',
    description: 'Crispy, bite-sized fried dough snack scented with nutmeg and vanilla. Perfectly crunchy.',
    price: 500,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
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
    image_url: 'https://images.unsplash.com/photo-1570197788417-0e82375c9ca7?auto=format&fit=crop&w=800&q=80',
    badge: 'Indulgent'
  },
  {
    name: 'Yoghurt',
    description: 'Thick, creamy sweetened probiotic yoghurt drink served ice cold.',
    price: 1500,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    badge: 'Healthy Choice'
  },
  {
    name: 'Kunu Aya',
    description: 'Nutritious traditional tiger nut milk drink infused with dates, coconut, and a touch of ginger.',
    price: 800,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    badge: 'Traditional'
  },
  {
    name: 'Kunu Geda',
    description: 'Nourishing Hausa groundnut (peanut) and rice milk porridge drink, warm and gently spiced.',
    price: 800,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80',
    badge: 'Northern Special'
  },
  {
    name: 'Zobo',
    description: 'Chilled organic hibiscus tea brewed with fresh pineapple juice, ginger, cloves, and mint leaves.',
    price: 600,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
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
