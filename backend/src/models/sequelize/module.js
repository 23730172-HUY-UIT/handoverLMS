export default function defineModule(sequelize, DataTypes) {
  return sequelize.define('Module', {
    module_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'module_id' },
    course_id: { type: DataTypes.INTEGER, field: 'course_id' },
    title: { type: DataTypes.STRING }
  }, {
    tableName: 'modules',
    timestamps: false,
  });
}
