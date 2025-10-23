import {packageService} from '../services/index.js';

export const getPackages = async (req, res) => {
    try {
        const rows = await packageService.getAllPackages();
        res.json(rows);
    } catch (err) {
        res.status(500).json({error: 'Database error', details: err.message});
    }
};

export const getPackage = async (req, res) => {
    try {
        const {id} = req.params;
        const pkg = await packageService.getPackageById(id);
        if (!pkg) return res.status(404).json({error: 'Package not found'});
        res.json(pkg);
    } catch (err) {
        res.status(500).json({error: 'Database error', details: err.message});
    }
};

export const createPackage = async (req, res) => {
    try {
        const {title, description, course_ids, instructor_id, image, price, level, featured} = req.body;
        if (!title || !Array.isArray(course_ids)) return res.status(400).json({error: 'Missing required fields: title and course_ids (array)'});

        const created = await packageService.createPackage({
            title,
            description,
            course_ids,
            instructor_id,
            image,
            price,
            level,
            featured
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(500).json({error: 'Database error', details: err.message});
    }
};

export const updatePackage = async (req, res) => {
    try {
        const {id} = req.params;
        const {title, description, course_ids, instructor_id, image, price, level, featured} = req.body;
        const updated = await packageService.updatePackageById(id, {
            title,
            description,
            course_ids,
            instructor_id,
            image,
            price,
            level,
            featured
        });
        if (!updated) return res.status(404).json({error: 'Package not found'});
        res.json(updated);
    } catch (err) {
        res.status(500).json({error: 'Database error', details: err.message});
    }
};

export const deletePackage = async (req, res) => {
    try {
        const {id} = req.params;
        await packageService.deletePackageById(id);
        res.json({success: true});
    } catch (err) {
        res.status(500).json({error: 'Database error', details: err.message});
    }
};
