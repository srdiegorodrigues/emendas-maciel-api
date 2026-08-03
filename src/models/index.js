const { sequelize } = require("../config/database");

const User            = require("./user.model")(sequelize);
const RefreshToken    = require("./refreshToken.model")(sequelize);
const Store           = require("./store.model")(sequelize);
const Category        = require("./category.model")(sequelize);
const Product         = require("./product.model")(sequelize);
const CategoryProduct = require("./categoryProduct.model")(sequelize);
const ProductImage    = require("./productImage.model")(sequelize);
const Cart            = require("./cart.model")(sequelize);
const CartItem        = require("./cartItem.model")(sequelize);
const Order           = require("./order.model")(sequelize);
const OrderItem       = require("./orderItem.model")(sequelize);
const Post            = require("./post.model")(sequelize);
const Tag             = require("./tag.model")(sequelize);
const PostTag         = require("./postTag.model")(sequelize);
const ContactMessage  = require("./contactMessage.model")(sequelize);
const Notification    = require("./notification.model")(sequelize);
const District        = require("./district.model")(sequelize);

// ---------- User ----------
User.hasMany(RefreshToken, { foreignKey: "userId", onDelete: "CASCADE" });
RefreshToken.belongsTo(User, { foreignKey: "userId" });

User.hasOne(Store, { foreignKey: "userId" });
Store.belongsTo(User, { foreignKey: "userId", as: "owner" });

User.hasOne(Cart, { foreignKey: "userId" });
Cart.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Post, { foreignKey: "authorId" });
Post.belongsTo(User, { foreignKey: "authorId", as: "author" });

User.hasMany(Notification, { foreignKey: "userId", onDelete: "CASCADE" });
Notification.belongsTo(User, { foreignKey: "userId" });

// ---------- Store ----------
Store.hasMany(Product, { foreignKey: "storeId", onDelete: "CASCADE" });
Product.belongsTo(Store, { foreignKey: "storeId" });

Store.hasMany(Order, { foreignKey: "storeId" });
Order.belongsTo(Store, { foreignKey: "storeId" });

// ---------- Category × Product (N:M) ----------
Product.belongsToMany(Category, {
  through: CategoryProduct,
  foreignKey: "productId",
  otherKey: "categoryId",
  as: "categories",
});
Category.belongsToMany(Product, {
  through: CategoryProduct,
  foreignKey: "categoryId",
  otherKey: "productId",
  as: "products",
});

// Hierarquia de categorias (auto-referência)
Category.belongsTo(Category, { foreignKey: "parentId", as: "parent" });
Category.hasMany(Category, { foreignKey: "parentId", as: "children" });

// ---------- Imagens ----------
Product.hasMany(ProductImage, { foreignKey: "productId", onDelete: "CASCADE", as: "images" });
ProductImage.belongsTo(Product, { foreignKey: "productId" });

// ---------- Carrinho ----------
Cart.hasMany(CartItem, { foreignKey: "cartId", onDelete: "CASCADE" });
CartItem.belongsTo(Cart, { foreignKey: "cartId" });

Product.hasMany(CartItem, { foreignKey: "productId" });
CartItem.belongsTo(Product, { foreignKey: "productId" });

// ---------- Pedidos ----------
Order.hasMany(OrderItem, { foreignKey: "orderId", onDelete: "CASCADE", as: "items" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

Product.hasMany(OrderItem, { foreignKey: "productId" });
OrderItem.belongsTo(Product, { foreignKey: "productId" });

// ---------- Blog ----------
Post.belongsToMany(Tag, { through: PostTag, foreignKey: "postId", otherKey: "tagId" });
Tag.belongsToMany(Post, { through: PostTag, foreignKey: "tagId", otherKey: "postId" });

module.exports = {
  sequelize,
  User, RefreshToken,
  Store,
  Category, CategoryProduct,
  Product, ProductImage,
  Cart, CartItem,
  Order, OrderItem,
  Post, Tag, PostTag,
  ContactMessage,
  Notification,
  District,
};
