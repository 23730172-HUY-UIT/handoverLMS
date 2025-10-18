import * as userService from './userService.js';
import * as newsService from './newsService.js';
import * as packageService from './packageService.js';
import * as courseService from './courseService.js';
import * as lessonService from './lessonService.js';


export { userService, newsService, packageService, courseService, lessonService };

const services = { userService, newsService, packageService, courseService, lessonService };
export default services;
