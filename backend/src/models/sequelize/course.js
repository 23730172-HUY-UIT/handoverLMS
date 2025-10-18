export default function defineCourse(sequelize, DataTypes) {
  return sequelize.define('Course', {
    course_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING },
    subtitle: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    image: { type: DataTypes.STRING },
    level: { type: DataTypes.STRING },
    schedule: { type: DataTypes.STRING },
    duration: { type: DataTypes.INTEGER },
    effort: { type: DataTypes.STRING },
    language: { type: DataTypes.STRING },
    certificate: { type: DataTypes.BOOLEAN },
    rating: { type: DataTypes.FLOAT },
    rating_count: { type: DataTypes.INTEGER },
    tags: { type: DataTypes.ARRAY(DataTypes.STRING) },
    skills: { type: DataTypes.ARRAY(DataTypes.STRING) },
    outcomes: { type: DataTypes.ARRAY(DataTypes.STRING) },
    instructorId: { type: DataTypes.INTEGER, field: 'instructor_id' }
  }, {
    tableName: 'courses',
    timestamps: false,
  });
}
