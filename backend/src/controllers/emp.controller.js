// backend/src/controllers/emp.controller.js

const Employee = require('../models/emp.model');
const mongoose = require('mongoose');

const toDto = (doc) => ({
  employee_id: doc._id.toString(),
  first_name: doc.first_name,
  last_name: doc.last_name,
  email: doc.email,
  position: doc.position,
  salary: doc.salary,
  date_of_joining: doc.date_of_joining,
  department: doc.department,
  // we store just the filename in DB
  // frontend should build URL: http://localhost:8090/uploads/<profile_picture>
  profile_picture: doc.profile_picture || null,
});

// GET /employees  -> list all
exports.list = async (_req, res, next) => {
  try {
    const items = await Employee.find().sort({ created_at: -1 });
    return res.status(200).json(items.map(toDto));
  } catch (err) {
    next(err);
  }
};

// GET /employees/search?department=&position=
exports.search = async (req, res, next) => {
  try {
    const { department, position } = req.query;
    const filter = {};

    if (department) filter.department = department;
    if (position) filter.position = position;

    const items = await Employee.find(filter).sort({ created_at: -1 });
    return res.status(200).json(items.map(toDto));
  } catch (err) {
    next(err);
  }
};

// POST /employees
exports.create = async (req, res, next) => {
  try {
    const payload = { ...req.body };

    // convert types coming as strings from form-data
    if (payload.salary !== undefined && payload.salary !== '') {
      const salaryNum = Number(payload.salary);
      if (!Number.isNaN(salaryNum)) {
        payload.salary = salaryNum;
      } else {
        delete payload.salary;
      }
    }

    if (payload.date_of_joining) {
      const dt = new Date(payload.date_of_joining);
      if (!Number.isNaN(dt.getTime())) {
        payload.date_of_joining = dt;
      } else {
        delete payload.date_of_joining;
      }
    }

    // attach uploaded file filename if any
    if (req.file) {
      // just the file name, NOT full path
      payload.profile_picture = req.file.filename;
    }

    const emp = await Employee.create(payload);

    return res.status(201).json({
      message: 'Employee created successfully.',
      employee_id: emp._id.toString(),
    });
  } catch (err) {
    next(err);
  }
};

// GET /employees/:eid
exports.getById = async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.eid);
    if (!emp) {
      return res
        .status(404)
        .json({ status: false, message: 'Not Found' });
    }
    return res.status(200).json(toDto(emp));
  } catch (err) {
    next(err);
  }
};

// PUT /employees/:eid
exports.updateById = async (req, res, next) => {
  try {
    const updates = { ...req.body };

    // convert incoming strings
    if (updates.salary !== undefined && updates.salary !== '') {
      const salaryNum = Number(updates.salary);
      if (!Number.isNaN(salaryNum)) {
        updates.salary = salaryNum;
      } else {
        delete updates.salary;
      }
    }

    if (updates.date_of_joining) {
      const dt = new Date(updates.date_of_joining);
      if (!Number.isNaN(dt.getTime())) {
        updates.date_of_joining = dt;
      } else {
        delete updates.date_of_joining;
      }
    }

    // file upload for update
    if (req.file) {
      updates.profile_picture = req.file.filename;
    }

    const emp = await Employee.findByIdAndUpdate(
      req.params.eid,
      updates,
      { new: true, runValidators: true }
    );

    if (!emp) {
      return res
        .status(404)
        .json({ status: false, message: 'Not Found' });
    }

    return res
      .status(200)
      .json({ message: 'Employee details updated successfully.' });
  } catch (err) {
    next(err);
  }
};

// DELETE /employees?eid=xxx
exports.remove = async (req, res, next) => {
  try {
    const { eid } = req.query;
    if (!eid || !mongoose.isValidObjectId(eid)) {
      return res
        .status(400)
        .json({ status: false, message: 'Invalid employee id' });
    }

    const del = await Employee.findByIdAndDelete(eid);
    if (!del) {
      return res
        .status(404)
        .json({ status: false, message: 'Not Found' });
    }

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
