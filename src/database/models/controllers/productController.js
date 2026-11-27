import { ProductModel } from '../models/productModel.js';

export const ProductController = {
  // GET /api/products - Listar todos
  async getAll(req, res) {
    try {
      const products = await ProductModel.findAll();
      return res.status(200).json(products);
    } catch (error) {
      return res.status(500).json({ error: 'Erro interno ao listar produtos.' });
    }
  },

  // GET /api/products/:id - Buscar por ID
  async getById(req, res) {
    try {
      const product = await ProductModel.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado.' });
      }
      return res.status(200).json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar produto.' });
    }
  },

  // POST /api/products - Criar produto
  async create(req, res) {
    try {
      const { name, category, brand, price } = req.body;
      if (!name || !category || !brand || price === undefined) {
        return res.status(400).json({ error: 'Campos obrigatórios: name, category, brand e price.' });
      }
      const newProduct = await ProductModel.create(req.body);
      return res.status(201).json(newProduct);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao cadastrar produto.' });
    }
  },

  // PUT /api/products/:id - Atualizar produto
  async update(req, res) {
    try {
      const existing = await ProductModel.findById(req.params.id);
      if (!existing) {
        return res.status(404).json({ error: 'Produto não encontrado.' });
      }
      const updated = await ProductModel.update(req.params.id, { ...existing, ...req.body });
      return res.status(200).json(updated);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar produto.' });
    }
  },

  // DELETE /api/products/:id - Remover produto
  async delete(req, res) {
    try {
      const deleted = await ProductModel.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Produto não encontrado.' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao remover produto.' });
    }
  },
};