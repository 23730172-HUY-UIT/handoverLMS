import { User } from '../models/sequelize/index.js';
import { Op } from 'sequelize';

export async function getAllUsers() {
  const result = await User.findAll({
    attributes: ['user_id', 'username', 'role', 'name', 'email', 'level', 'title', 'position', 'department', 'promotion']
  });
  return result.map(u => u.get({ plain: true }));
}

export async function findUserByUsername(username) {
  const result = await User.findOne({
    where: { username },
    attributes: ['user_id', 'username', 'password', 'role', 'name', 'email']
  });
  return result ? result.get({ plain: true }) : null;
}

export async function findUserByUsernameOrEmail(username, email) {
  const result = await User.findOne({
    where: {
      [Op.or]: [
        { username },
        { email }
      ]
    },
    attributes: ['user_id']
  });
  return result ? result.get({ plain: true }) : null;
}

export async function createUser({ username, passwordHash, role, name, email }) {
  const result = await User.create({
    username,
    password: passwordHash,
    role: role || 'user',
    name,
    email
  });
  // Chỉ trả về các trường cần thiết
  const { id, username: uname, role: urole, name: uname2, email: uemail } = result.get({ plain: true });
  return { id, username: uname, role: urole, name: uname2, email: uemail };
}

export async function updateUserById(id, updates) {
  const allowed = {};
  if (updates.role) allowed.role = updates.role;
  if (updates.level) allowed.level = updates.level;
  if (updates.title) allowed.title = updates.title;
  if (Object.keys(allowed).length === 0) return null;
  await User.update(allowed, { where: { id } });
  const result = await User.findByPk(id, {
    attributes: ['user_id', 'username', 'role', 'name', 'email', 'level', 'title']
  });
  return result ? result.get({ plain: true }) : null;
}

export async function getUsersByRole(role) {
  const result = await User.findAll({
    where: { role },
    attributes: ['user_id', 'username', 'role', 'name', 'email']
  });
  return result.map(u => u.get({ plain: true }));
}
