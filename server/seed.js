const { initDb, run, get, all } = require('./database');
const bcrypt = require('bcryptjs');

const initialMenuItems = [
  // ===== PASTRIES =====
  {
    name: 'Chin Chin',
    description: 'Crunchy, sweet fried dough snack made with flour, sugar, and a hint of nutmeg. A beloved Nigerian classic perfect for any occasion.',
    price: 500,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular'
  },
  {
    name: 'Sugar Donut',
    description: 'Soft, fluffy ring donuts coated in fine granulated sugar. Freshly fried to golden perfection with a pillowy center.',
    price: 300,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    badge: 'Sweet'
  },
  {
    name: 'Meat Pie',
    description: 'Flaky, buttery pastry crust filled with seasoned minced beef, potatoes, carrots, and aromatic spices. Baked to golden perfection.',
    price: 700,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller'
  },
  {
    name: 'Egg Roll',
    description: 'Hard-boiled egg wrapped in a savory seasoned dough and deep-fried until crispy. A satisfying Nigerian snack staple.',
    price: 500,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1619221882220-947b3d3c8861?auto=format&fit=crop&w=800&q=80',
    badge: 'Classic'
  },
  {
    name: 'Beef Burger',
    description: 'Juicy seasoned beef patty with fresh lettuce, tomatoes, onions, and special sauce in a toasted sesame bun.',
    price: 2500,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    badge: 'Premium'
  },
  {
    name: 'Bento Cake',
    description: 'Adorable mini Korean-style lunchbox cake with smooth buttercream frosting and custom message. Perfect for gifting and celebrations.',
    price: 5000,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    badge: 'Chef Special'
  },
  {
    name: 'Roasted Peanuts',
    description: 'Crunchy roasted groundnuts seasoned with a touch of salt. A healthy, protein-packed Nigerian street snack.',
    price: 200,
    category: 'Pastries',
    image_url: 'https://images.unsplash.com/photo-1567892320421-1c657571ea4e?auto=format&fit=crop&w=800&q=80',
    badge: 'Crunchy'
  },

  // ===== DRINKS =====
  {
    name: 'Kunu Aya (Tiger Nut Drink)',
    description: 'Creamy, naturally sweet tiger nut milk blended with dates, ginger, and coconut. A refreshing and nutritious traditional drink.',
    price: 500,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    badge: 'Refreshing'
  },
  {
    name: 'Zobo (Hibiscus Drink)',
    description: 'Chilled hibiscus flower infusion with ginger, cloves, and pineapple. A tangy, deep-red Nigerian classic served ice-cold.',
    price: 400,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80',
    badge: 'Traditional'
  },
  {
    name: 'Vanilla Ice Cream',
    description: 'Rich and creamy classic vanilla bean ice cream made with real Madagascar vanilla. Smooth and indulgent.',
    price: 1000,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1570197788417-0e82375c9ca7?auto=format&fit=crop&w=800&q=80',
    badge: 'Creamy'
  },
  {
    name: 'Strawberry Ice Cream',
    description: 'Luscious strawberry ice cream made with real fruit puree. Sweet, fruity, and absolutely delightful.',
    price: 1000,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80',
    badge: 'Fruity'
  },
  {
    name: 'Chocolate Ice Cream',
    description: 'Premium dark chocolate ice cream with rich cocoa flavor. Decadently smooth and intensely chocolatey.',
    price: 1200,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    badge: 'Decadent'
  },
  {
    name: 'Yoghurt (Plain)',
    description: 'Thick, creamy natural yoghurt made from fresh milk. Smooth and tangy with live active cultures for gut health.',
    price: 800,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    badge: 'Healthy'
  },
  {
    name: 'Strawberry Yoghurt',
    description: 'Creamy yoghurt swirled with real strawberry compote. A fruity, refreshing treat that is both healthy and delicious.',
    price: 900,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&q=80',
    badge: 'Fruity'
  },
  {
    name: 'Vanilla Milkshake',
    description: 'Thick and frothy vanilla milkshake blended with premium ice cream and fresh milk. Topped with whipped cream.',
    price: 1500,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    badge: 'Classic'
  },
  {
    name: 'Chocolate Milkshake',
    description: 'Indulgent chocolate milkshake with rich cocoa, chocolate ice cream, and a drizzle of chocolate syrup. Pure bliss.',
    price: 1500,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending'
  },
  {
    name: 'Fura da Nono',
    description: 'Traditional Northern Nigerian drink made from fermented cow milk (nono) mixed with millet balls (fura). Thick, tangy, and nourishing.',
    price: 600,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
    badge: 'Traditional'
  }
];

async function seedData() {
  await initDb();

  // Check if menu items already exist
  const existingMenu = await all('SELECT COUNT(*) as count FROM menu_items');
  if (existingMenu[0].count === 0) {
    console.log('Seeding initial menu items...');
    for (const item of initialMenuItems) {
      await run(
        `INSERT INTO menu_items (name, description, price, category, image_url, badge)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [item.name, item.description, item.price, item.category, item.image_url, item.badge]
      );
    }
    console.log(`Successfully seeded ${initialMenuItems.length} menu items.`);
  } else {
    console.log(`Menu items already present (${existingMenu[0].count} items). Skipping menu seed.`);
  }

  // Check if default demo user exists
  const existingUser = await get('SELECT * FROM users WHERE email = ?', ['alex@example.com']);
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('password123', 10);
    await run(
      `INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)`,
      ['Alex Johnson', 'alex@example.com', hashedPassword, '+234 801 234 5678']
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
