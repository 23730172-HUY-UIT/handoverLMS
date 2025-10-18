export default function defineNews(sequelize, DataTypes) {
  return sequelize.define('News', {
    news_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING },
    summary: { type: DataTypes.TEXT },
  content: { type: DataTypes.JSON },
    image: { type: DataTypes.STRING },
    tags: { type: DataTypes.ARRAY(DataTypes.STRING) },
    author: { type: DataTypes.STRING },
    created_at: { type: DataTypes.DATE },
    updated_at: { type: DataTypes.DATE }
  }, {
    tableName: 'news',
    timestamps: false,
  });
}
