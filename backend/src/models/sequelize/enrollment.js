export default function defineEnrollment(sequelize, DataTypes) {
  return sequelize.define('Enrollment', {
    enrollment_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'enrollment_id' },
    user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    course_id: { type: DataTypes.INTEGER, allowNull: false, field: 'course_id' },
    enrollment_date: { type: DataTypes.DATE },
    status: { type: DataTypes.STRING },
  }, {
    tableName: 'enrollments',
    timestamps: false,
  });
}
