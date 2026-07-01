'use strict';

module.exports = (sequelize, DataTypes) => {
  const Post = sequelize.define(
    'Post',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      authorId: { type: DataTypes.UUID, allowNull: false, field: 'author_id' },
      title: { type: DataTypes.STRING(200), allowNull: false },
      slug: { type: DataTypes.STRING(220), allowNull: false, unique: true },
      excerpt: { type: DataTypes.STRING(300), allowNull: true },
      content: { type: DataTypes.TEXT('long'), allowNull: false },
      coverImageUrl: { type: DataTypes.STRING(255), allowNull: true, field: 'cover_image_url' },
      status: { type: DataTypes.ENUM('draft', 'published'), allowNull: false, defaultValue: 'draft' },
      publishedAt: { type: DataTypes.DATE, allowNull: true, field: 'published_at' },
    },
    { tableName: 'posts', underscored: true, paranoid: true },
  );

  Post.associate = (models) => {
    Post.belongsTo(models.User, { foreignKey: 'authorId', as: 'author' });
    Post.belongsToMany(models.Tag, {
      through: models.PostTag,
      foreignKey: 'postId',
      otherKey: 'tagId',
      as: 'tags',
    });
  };

  return Post;
};
