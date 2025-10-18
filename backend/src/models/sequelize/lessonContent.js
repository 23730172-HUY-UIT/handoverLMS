export default function defineLessonContent(sequelize, DataTypes) {
  return sequelize.define('LessonContent', {
  lessonId: { type: DataTypes.INTEGER, field: 'lesson_id', primaryKey: true },
    video_url: { type: DataTypes.STRING },
    slide_url: { type: DataTypes.STRING },
    pdf_url: { type: DataTypes.STRING },
    content: { type: DataTypes.TEXT }
  }, {
    tableName: 'lesson_content',
    timestamps: false,
  });
}
