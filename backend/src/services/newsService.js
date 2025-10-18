import { News } from '../models/sequelize/index.js';

export async function getAllNews() {
  const result = await News.findAll({ order: [['created_at', 'DESC']] });
  return result.map(item => item.get({ plain: true }));
}

export async function getNewsById(id) {
  const news = await News.findByPk(id);
  return news ? news.get({ plain: true }) : null;
}

export async function createNews({ title, summary, content, image, tags, author }) {
  const created = await News.create({ title, summary, content, image, tags, author, created_at: new Date() });
  return created.get({ plain: true });
}

export async function updateNewsById(id, { title, summary, content, image, tags, author }) {
  await News.update({ title, summary, content, image, tags, author, updated_at: new Date() }, { where: { news_id: id } });
  const updated = await News.findByPk(id);
  return updated ? updated.get({ plain: true }) : null;
}

export async function deleteNewsById(id) {
  const deleted = await News.findByPk(id);
  await News.destroy({ where: { news_id: id } });
  return deleted ? deleted.get({ plain: true }) : null;
}
