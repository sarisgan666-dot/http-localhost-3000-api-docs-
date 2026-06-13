const { Op } = require("sequelize");
const { Admin } = require("../models");
const { ValidateAdmin } = require("../validation/admin.validation");



// Create Admin
exports.createAdmin = async (req, res) => {
  try {
    const { error } = ValidateAdmin(req.body);

    if (error) {
      return res.status(400).send({
        message: error.details[0].message,
      });
    }

    const { name, login, hashed_password, is_active, is_creator } =
      req.body;

    const existingAdmin = await Admin.findOne({
      where: {
        login,
      },
    });

    if (existingAdmin) {
      return res.status(409).json({
        message: "Bu login allaqachon mavjud",
      });
    }

    const admin = await Admin.create({
      name,
      login,
      hashed_password,
      is_active,
      is_creator,
    });

    res.status(201).json(admin);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Get All Admins
exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.findAll();

    res.status(200).json(admins);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Get Admin By ID
exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin topilmadi",
      });
    }

    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Update Admin
exports.updateAdmin = async (req, res) => {
  try {
const { error } = ValidateAdmin(req.body);
if (error) {
  return res.status(400).send({
    message: error.details[0].message,
  });
    }

    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin topilmadi",
      });
    }

    if (req.body.login) {
      const existingAdmin = await Admin.findOne({
        where: {
          login: req.body.login,
          id: {
            [Op.ne]: req.params.id,
          },
        },
      });

      if (existingAdmin) {
        return res.status(409).json({
          message: "Bu login allaqachon mavjud",
        });
      }
    }

    await admin.update(req.body);

    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Delete Admin
exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin topilmadi",
      });
    }

    await admin.destroy();

    res.status(200).json({
      message: "Admin o'chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Search Admin
exports.searchAdmin = async (req, res) => {
  try {
    const { query } = req.query;

    const admins = await Admin.findAll({
      where: {
        name: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(admins);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};