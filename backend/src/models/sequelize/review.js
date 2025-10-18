export default function defineReview(sequelize, DataTypes) {
  return sequelize.define('Review', {
    review_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'review_id' },
    course_id: { type: DataTypes.INTEGER, field: 'course_id' },
    user_name: { type: DataTypes.STRING },
    rating: { type: DataTypes.FLOAT },
    comment: { type: DataTypes.TEXT }
  }, {
    tableName: 'reviews',
    timestamps: false,
  });
}