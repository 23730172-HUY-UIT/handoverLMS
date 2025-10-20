export default function defineCoursePackage(sequelize, DataTypes) {
  return sequelize.define('CoursePackage', {
    course_package_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    course_ids: { type: DataTypes.ARRAY(DataTypes.INTEGER) }
  }, {
    tableName: 'course_packages',
    timestamps: false,
  });
}