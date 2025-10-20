import { CoursePackage } from '../models/sequelize/index.js';

export async function getAllPackages() {
  const result = await CoursePackage.findAll({ order: [['course_package_id', 'DESC']] });

  return result.map(item =>{
      const plain = item.get({ plain: true });
        return {
          ...plain, id: plain.course_package_id };
  });
}

export async function createPackage({ title, description, course_ids }) {
  const created = await CoursePackage.create({ title, description, course_ids });
  return created.get({ plain: true });
}

export async function updatePackageById(id, { title, description, course_ids }) {
  await CoursePackage.update({ title, description, course_ids }, { where: { id } });
  const updated = await CoursePackage.findByPk(id);
  return updated ? updated.get({ plain: true }) : null;
}

export async function deletePackageById(id) {
  await CoursePackage.destroy({ where: { id } });
  return true;
}
