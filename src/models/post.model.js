const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class Post extends Model {}

  Post.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      authorId: { type: DataTypes.INTEGER, allowNull: false, field: "author_id" },
      title: { type: DataTypes.STRING(160), allowNull: false },
      slug: { type: DataTypes.STRING(180), allowNull: false, unique: true },
      content: { type: DataTypes.TEXT("long"), allowNull: false },
      excerpt: { type: DataTypes.STRING(280), allowNull: true },
      coverImageUrl: { type: DataTypes.STRING(255), allowNull: true, field: "cover_image_url" },
      status: { type: DataTypes.ENUM("draft", "published"), allowNull: false, defaultValue: "draft" },
      publishedAt: { type: DataTypes.DATE, allowNull: true, field: "published_at" },
    },
    {
      sequelize,
      modelName: "Post",
      tableName: "posts",
      paranoid: true,
    }
  );

  return Post;
};
