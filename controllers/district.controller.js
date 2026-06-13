const { District,Region } = require("../models");
const { ValidateDistrict } = require("../validation/district.validation");
exports.createDistrict = async (req, res) => {
  try {
    const { error } = ValidateDistrict(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    const { name, regionId } = req.body;

    const existingDistrict = await District.findOne({
      where: { name, regionId },
    });

    if (existingDistrict) {
      return res.status(409).json({ message: "Bu district allaqachon mavjud" });
    }

    const district = await District.create({ name, regionId });

    res.status(201).json(district);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDistricts = async (req, res) => {
  try {
    const districts = await District.findAll();
    res.status(200).json(districts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDistrictById = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id,
      {

        include:[
          {
            model: Region,
            as: "region",
          },
          
        ]
      }
    );

    if (!district) {
      return res.status(404).json({ message: "District topilmadi" });
    }

    res.status(200).json(district);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDistrict = async (req, res) => {
  try {
    const { error } = ValidateDistrict(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const district = await District.findByPk(req.params.id);

    if (!district) {
      return res.status(404).json({ message: "District topilmadi" });
    }

    await district.update(req.body);
    res.status(200).json(district);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDistrict = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id);

    if (!district) {
      return res.status(404).json({ message: "District topilmadi" });
    }

    await district.destroy();
    res.status(200).json({ message: "District o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
