export default function defineFaq(sequelize, DataTypes) {
  return sequelize.define('Faq', {
    faq_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'faq_id' },
    course_id: { type: DataTypes.INTEGER, field: 'course_id' },
    question: { type: DataTypes.TEXT },
    answer: { type: DataTypes.TEXT }
  }, {
    tableName: 'faqs',
    timestamps: false,
  });
}