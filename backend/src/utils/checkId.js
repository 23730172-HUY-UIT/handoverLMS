// Utility to check if a given id exists in a Sequelize model
export async function checkIdExists(model, id, idField = 'id') {
  const found = await model.findOne({ where: { [idField]: id } });
  return !!found;
}
