export default function defineInstructor(sequelize, DataTypes) {
  return sequelize.define('Instructor', {
    instructor_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    title: { type: DataTypes.STRING },
    avatar: { type: DataTypes.STRING },
    bio: { type: DataTypes.TEXT },
  }, {
    tableName: 'instructors',
    timestamps: false,
  });
}
