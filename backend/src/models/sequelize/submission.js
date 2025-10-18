export default function defineSubmission(sequelize, DataTypes) {
  return sequelize.define('Submission', {
    submission_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'submission_id' },
    assignment_id: { type: DataTypes.INTEGER, allowNull: false, field: 'assignment_id' },
    user_id: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    submitted_at: { type: DataTypes.DATE },
    score: { type: DataTypes.INTEGER },
    feedback: { type: DataTypes.TEXT },
  }, {
    tableName: 'submissions',
    timestamps: false,
  });
}
