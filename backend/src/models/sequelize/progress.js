export default function defineProgress(sequelize, DataTypes) {
  return sequelize.define('Progress', {
    progress_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'progress_id' },
    user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    lesson_id: { type: DataTypes.INTEGER, allowNull: false, field: 'lesson_id' },
    completed: { type: DataTypes.BOOLEAN },
    timestamp: { type: DataTypes.DATE },
  }, {
    tableName: 'progress',
    timestamps: false,
  });
}
