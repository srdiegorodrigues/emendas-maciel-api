const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class PostTag extends Model {}

  PostTag.init(
    {
      postId: { type: DataTypes.INTEGER, allowNull: false, field: "post_id", primaryKey: true },
      tagId: { type: DataTypes.INTEGER, allowNull: false, field: "tag_id", primaryKey: true },
    },
    { sequelize, modelName: "PostTag", tableName: "post_tags", timestamps: false }
  );

  return PostTag;
};
