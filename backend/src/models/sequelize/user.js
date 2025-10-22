export default function defineUser(sequelize, DataTypes) {
  return sequelize.define('User', {
    user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.STRING, allowNull: false, defaultValue: 'user' },
    name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    level: { type: DataTypes.STRING, defaultValue: 'staff' },
    title: { type: DataTypes.STRING, defaultValue: 'staff' },
    position: { type: DataTypes.STRING, defaultValue: 'staff' },
    start_date: { type: DataTypes.DATE },
    department: { type: DataTypes.STRING },
    promotion: { type: DataTypes.BOOLEAN, defaultValue: false },
  }, {
    tableName: 'users',
    timestamps: false,
  });
}
