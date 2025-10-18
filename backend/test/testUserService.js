import {
  getAllUsers,
  findUserByUsername,
  findUserByUsernameOrEmail,
  createUser,
  updateUserById,
  getUsersByRole
} from '../src/services/userService.js';

async function testUserService() {
  console.log('--- getAllUsers ---');
  const all = await getAllUsers();
  console.log(all);

  console.log('--- createUser ---');
  const newUser = await createUser({
    username: 'testuser_' + Date.now(),
    passwordHash: 'hashedpassword',
    role: 'user',
    name: 'Test User',
    email: 'testuser_' + Date.now() + '@example.com'
  });
  console.log(newUser);

  console.log('--- findUserByUsername ---');
  const found = await findUserByUsername(newUser.username);
  console.log(found);

  console.log('--- updateUserById ---');
  const updated = await updateUserById(newUser.id, { role: 'admin', title: 'Boss', level: 'A' });
  console.log(updated);

  console.log('--- findUserByUsernameOrEmail ---');
  const found2 = await findUserByUsernameOrEmail(newUser.username, newUser.email);
  console.log(found2);

  console.log('--- getUsersByRole (admin) ---');
  const admins = await getUsersByRole('admin');
  console.log(admins);
}

// Run test trực tiếp cho ES module
testUserService().catch(console.error);
