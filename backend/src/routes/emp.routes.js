// backend/src/routes/emp.routes.js

const express = require('express');
const { body, param, query } = require('express-validator');
const { handleValidation } = require('../middleware/validate');
const ctrl = require('../controllers/emp.controller');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Ensure uploads directory exists
const UPLOADS_DIR = 'uploads';
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer configuration for profile picture uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path
      .basename(file.originalname, ext)
      .replace(/\s+/g, '_');
    cb(null, `${Date.now()}_${base}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({ storage, fileFilter });

// Routes

// GET /employees -> list all
router.get('/employees', ctrl.list);

// GET /employees/search -> filters (department, position)
router.get(
  '/employees/search',
  [
    query('department').optional().trim(),
    query('position').optional().trim(),
  ],
  handleValidation,
  ctrl.search
);

// POST /employees -> create employee (multipart/form-data, with profile picture)
router.post(
  '/employees',
  upload.single('profile_picture'),
  [
    body('first_name')
      .trim()
      .notEmpty()
      .withMessage('first_name is required'),
    body('last_name')
      .trim()
      .notEmpty()
      .withMessage('last_name is required'),
    body('email')
      .isEmail()
      .withMessage('valid email is required'),
    body('position')
      .trim()
      .notEmpty()
      .withMessage('position is required'),
    body('salary')
      .optional({ checkFalsy: true })
      .isNumeric()
      .withMessage('salary must be a number'),
    body('date_of_joining')
      .optional({ checkFalsy: true })
      .isISO8601()
      .withMessage('date_of_joining must be ISO date'),
    body('department')
      .trim()
      .notEmpty()
      .withMessage('department is required'),
  ],
  handleValidation,
  ctrl.create
);

// GET /employees/:eid -> get by id
router.get(
  '/employees/:eid',
  [param('eid').isMongoId().withMessage('invalid employee id')],
  handleValidation,
  ctrl.getById
);

// PUT /employees/:eid -> update (supports profile picture upload)
router.put(
  '/employees/:eid',
  upload.single('profile_picture'),
  [
    param('eid').isMongoId().withMessage('invalid employee id'),
    body('first_name').optional().trim().notEmpty(),
    body('last_name').optional().trim().notEmpty(),
    body('email').optional().isEmail().withMessage('valid email is required'),
    body('position').optional().trim().notEmpty(),
    body('salary')
      .optional({ checkFalsy: true })
      .isNumeric()
      .withMessage('salary must be a number'),
    body('date_of_joining')
      .optional({ checkFalsy: true })
      .isISO8601()
      .withMessage('date_of_joining must be ISO date'),
    body('department').optional().trim().notEmpty(),
  ],
  handleValidation,
  ctrl.updateById
);

// DELETE /employees?eid=xxx -> delete
router.delete(
  '/employees',
  [query('eid').isMongoId().withMessage('invalid employee id')],
  handleValidation,
  ctrl.remove
);

module.exports = router;
