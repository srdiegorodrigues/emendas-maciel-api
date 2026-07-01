'use strict';

module.exports = (sequelize, DataTypes) => {
  const PostTag = sequelize.define(
    'PostTag',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      postId: { type: DataTypes.UUID, allowNull: false, field: 'post_id' },
      tagId: { type: DataTypes.UUID, allowNull: false, field: 'tag_id' },
    },
    { tableName: 'post_tags', underscored: true },
  );

  return PostTag;
};
