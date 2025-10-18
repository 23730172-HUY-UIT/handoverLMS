export default function defineAssignment(sequelize, DataTypes) {
  return sequelize.define('Assignment', {
    assignment_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'assignment_id' },
    lesson_id: { type: DataTypes.INTEGER, allowNull: false, field: 'lesson_id' },
    title: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    due_date: { type: DataTypes.DATE },
    max_score: { type: DataTypes.INTEGER },
  }, {
    tableName: 'assignments',
    timestamps: false,
  });
}
