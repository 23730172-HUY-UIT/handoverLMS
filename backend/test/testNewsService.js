import {
  getAllNews,
  getNewsById,
  createNews,
  updateNewsById,
  deleteNewsById
} from '../src/services/newsService.js';

async function testNewsService() {
  console.log('--- getAllNews ---');
  const all = await getAllNews();
  console.log(all);

  console.log('--- createNews ---');
  const newNews = await createNews({
    title: 'Test News ' + Date.now(),
    summary: 'Test summary',
    content: [{ type: 'paragraph', text: 'Test content' }],
    image: 'https://example.com/image.jpg',
    tags: ['test', 'news'],
    author: 'Tester'
  });
  console.log(newNews);

  console.log('--- getNewsById ---');
  const found = await getNewsById(newNews.id);
  console.log(found);

  console.log('--- updateNewsById ---');
  const updated = await updateNewsById(newNews.id, {
    title: 'Updated Title',
    summary: 'Updated summary',
    content: 'Updated content',
    image: 'https://example.com/updated.jpg',
    tags: ['updated'],
    author: 'Admin'
  });
  console.log(updated);

  console.log('--- deleteNewsById ---');
  const deleted = await deleteNewsById(newNews.id);
  console.log('Deleted:', deleted);
}

testNewsService().catch(console.error);
