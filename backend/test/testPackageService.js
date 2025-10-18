import {
  getAllPackages,
  createPackage,
  updatePackageById,
  deletePackageById
} from '../src/services/packageService.js';

async function testPackageService() {
  console.log('--- getAllPackages ---');
  const all = await getAllPackages();
  console.log(all);

  console.log('--- createPackage ---');
  const newPkg = await createPackage({
    title: 'Test Package ' + Date.now(),
    description: 'Test description',
    course_ids: [1, 2]
  });
  console.log(newPkg);

  console.log('--- updatePackageById ---');
  const updated = await updatePackageById(newPkg.id, {
    title: 'Updated Title',
    description: 'Updated description',
    course_ids: [1]
  });
  console.log(updated);

  console.log('--- deletePackageById ---');
  const deleted = await deletePackageById(newPkg.id);
  console.log('Deleted:', deleted);
}

testPackageService().catch(console.error);
