export default function defineLesson(sequelize, DataTypes) {
  return sequelize.define('Lesson', {
    lesson_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    module_id: { type: DataTypes.INTEGER },
    title: { type: DataTypes.STRING },
    duration: { type: DataTypes.INTEGER }
  }, {
    tableName: 'lessons',
    timestamps: false,
  });
}
