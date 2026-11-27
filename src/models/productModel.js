import { openDb } from '../database/db.js';

export const ProductModel = {
  async findAll() {
    const db = await openDb();
    return db.all('SELECT * FROM products');
  },

  async findById(id) {
    const db = await openDb();
    return db.get('SELECT * FROM products WHERE id = ?', [id]);
  },

  async create({ name, category, brand, price, price_discount, description, image }) {
    const db = await openDb();
    const result = await db.run(
      `INSERT INTO products (name, category, brand, price, price_discount, description, image)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, category, brand, price, price_discount || null, description || '', image || '']
    );
    return this.findById(result.lastID);
  },

  async update(id, { name, category, brand, price, price_discount, description, image }) {
    const db = await openDb();
    await db.run(
      `UPDATE products
       SET name = ?, category = ?, brand = ?, price = ?, price_discount = ?, description = ?, image = ?
       WHERE id = ?`,
      [name, category, brand, price, price_discount || null, description || '', image || '', id]
    );
    return this.findById(id);
  },

  async delete(id) {
    const db = await openDb();
    const result = await db.run('DELETE FROM products WHERE id = ?', [id]);
    return result.changes > 0;
  },
};