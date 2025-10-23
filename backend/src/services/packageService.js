import sequelize from '../config/sequelize.js';
import {QueryTypes} from 'sequelize';
import {CoursePackage} from '../models/sequelize/index.js';

export async function getAllPackages() {
    // lấy tất cả package cùng instructor (nếu có) rồi nạp courses theo order
    const packages = await sequelize.query(
        `SELECT cp.*,
                i.instructor_id,
                i.user_id AS instructor_user_id,
                i.name    AS instructor_name,
                i.avatar  AS instructor_avatar,
                i.title   AS instructor_title
         FROM course_packages cp
                  LEFT JOIN instructors i ON cp.instructor_id = i.instructor_id
         ORDER BY cp.course_package_id DESC`,
        {type: QueryTypes.SELECT}
    );

    // cho mỗi package, lấy courses theo thứ tự từ package_course_items
    const results = [];
    for (const p of packages) {
        const courses = await sequelize.query(
            `SELECT c.*, pci."order"
             FROM package_course_items pci
                      JOIN courses c ON c.course_id = pci.course_id
             WHERE pci.course_package_id = :pid
             ORDER BY pci."order"`,
            {replacements: {pid: p.course_package_id}, type: QueryTypes.SELECT}
        );

        results.push({
            ...p,
            id: p.course_package_id,
            instructor: p.instructor_id ? {
                instructor_id: p.instructor_id,
                user_id: p.instructor_user_id,
                name: p.instructor_name,
                avatar: p.instructor_avatar,
                title: p.instructor_title,
            } : null,
            courses,
        });
    }

    return results;
}

//Dùng Sequelize ORM (không dùng query thô)
// const packages = await CoursePackage.findAll({
//     include: [
//         {
//             model: PackageCourseItem,
//             as: 'items',
//             include: [{ model: Course, as: 'course' }],
//             order: [['order', 'ASC']]
//         },
//         { model: Instructor, as: 'Instructor' }
//     ],
//     order: [['course_package_id', 'DESC']]
// });

export async function getPackageById(id) {
    const rows = await sequelize.query(
        `SELECT cp.*,
                i.instructor_id,
                i.user_id AS instructor_user_id,
                i.name    AS instructor_name,
                i.avatar  AS instructor_avatar,
                i.title   AS instructor_title
         FROM course_packages cp
                  LEFT JOIN instructors i ON cp.instructor_id = i.instructor_id
         WHERE cp.course_package_id = :pid LIMIT 1`,
        {replacements: {pid: id}, type: QueryTypes.SELECT}
    );
    const p = rows[0];
    if (!p) return null;
    const courses = await sequelize.query(
        `SELECT c.*, pci."order"
         FROM package_course_items pci
                  JOIN courses c ON c.course_id = pci.course_id
         WHERE pci.course_package_id = :pid
         ORDER BY pci."order"`,
        {replacements: {pid: id}, type: QueryTypes.SELECT}
    );
    return {
        ...p,
        id: p.course_package_id,
        instructor: p.instructor_id ? {
            instructor_id: p.instructor_id,
            user_id: p.instructor_user_id,
            name: p.instructor_name,
            avatar: p.instructor_avatar,
            title: p.instructor_title,
        } : null,
        courses,
    };
}

export async function createPackage({
                                        title,
                                        description,
                                        course_ids = [],
                                        instructor_id = null,
                                        image = null,
                                        price = 0,
                                        level = null,
                                        featured = false
                                    }) {
    // dùng transaction để tạo package và package_course_items
    const t = await sequelize.transaction();
    try {
        const created = await CoursePackage.create({
            title,
            description,
            course_ids,
            instructor_id,
            image,
            price,
            level,
            featured
        }, {transaction: t});
        const packageId = created.get('course_package_id');

        // insert items with order
        if (Array.isArray(course_ids) && course_ids.length) {
            const inserts = course_ids.map((courseId, idx) => ({
                course_package_id: packageId,
                course_id: courseId,
                order: idx + 1
            }));
            const values = inserts.map((it) => `(${packageId}, ${it.course_id}, ${it.order})`).join(',');
            await sequelize.query(
                `INSERT INTO package_course_items (course_package_id, course_id, "order")
                 VALUES ${values}`,
                {transaction: t}
            );
        }

        await t.commit();
        return getPackageById(packageId);
    } catch (err) {
        await t.rollback();
        throw err;
    }
}

export async function updatePackageById(id, {
    title,
    description,
    course_ids = null,
    instructor_id = null,
    image = null,
    price = null,
    level = null,
    featured = null
}) {
    const t = await sequelize.transaction();
    try {
        // build update object
        const updateObj = {};
        if (title !== undefined) updateObj.title = title;
        if (description !== undefined) updateObj.description = description;
        if (course_ids !== null) updateObj.course_ids = course_ids;
        if (instructor_id !== null) updateObj.instructor_id = instructor_id;
        if (image !== null) updateObj.image = image;
        if (price !== null) updateObj.price = price;
        if (level !== null) updateObj.level = level;
        if (featured !== null) updateObj.featured = featured;

        await CoursePackage.update(updateObj, {where: {course_package_id: id}, transaction: t});

        if (course_ids !== null) {
            // replace package_course_items for this package
            await sequelize.query(`DELETE
                                   FROM package_course_items
                                   WHERE course_package_id = :pid`, {replacements: {pid: id}, transaction: t});
            if (Array.isArray(course_ids) && course_ids.length) {
                const inserts = course_ids.map((courseId, idx) => `(${id}, ${courseId}, ${idx + 1})`).join(',');
                await sequelize.query(`INSERT INTO package_course_items (course_package_id, course_id, "order")
                                       VALUES ${inserts}`, {transaction: t});
            }
        }

        await t.commit();
        return getPackageById(id);
    } catch (err) {
        await t.rollback();
        throw err;
    }
}

export async function deletePackageById(id) {
    // cascade should delete package_course_items
    await CoursePackage.destroy({where: {course_package_id: id}});
    return true;
}
