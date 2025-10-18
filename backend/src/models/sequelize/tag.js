export default function definetag(sequelize, DataTypes) {
  return sequelize.define('Tag', {
    tag_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'tag_id' },
    tag_name: { type: DataTypes.DATE },
  }, {
    tableName: 'tags',
    timestamps: false,
  });
}