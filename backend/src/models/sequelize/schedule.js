export default function defineSchedule(sequelize, DataTypes) {
  return sequelize.define('Schedule', {
    schedule_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'schedule_id' },
    user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    course_id: { type: DataTypes.INTEGER, allowNull: false, field: 'course_id' },
    scheduled_date: { type: DataTypes.DATE },
    note: { type: DataTypes.TEXT },
  }, {
    tableName: 'schedules',
    timestamps: false,
  });
}
