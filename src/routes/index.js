'use strict';

const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const storeRoutes = require('./store.routes');
const categoryRoutes = require('./category.routes');
const productRoutes = require('./product.routes');
const cartRoutes = require('./cart.routes');
const orderRoutes = require('./order.routes');
const reviewRoutes = require('./review.routes');
const postRoutes = require('./post.routes');
const contactRoutes = require('./contact.routes');
const notificationRoutes = require('./notification.routes');

// Módulo de referência, 100% implementado:
router.use('/auth', authRoutes);

// Módulos "TODO" — estrutura pronta, lógica a ser implementada pelos devs
// juniores seguindo o padrão do módulo /auth. Ver README, seção
// "Roteiro de implementação".
router.use('/users', userRoutes);
router.use('/stores', storeRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/cart', cartRoutes);
router.use('/orders', orderRoutes);
router.use('/reviews', reviewRoutes);
router.use('/posts', postRoutes);
router.use('/contact', contactRoutes);
router.use('/notifications', notificationRoutes);

module.exports = router;
