module.exports = (sequelize, DataTypes) => {
  const District = sequelize.define("District", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    regionId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  });

  District.associate = (models) => {
    District.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "region",
    });
    District.hasMany(models.Venue, {
      foreignKey: "districtId",
      as: "venues",
    });
    District.hasMany(models.CustomerAddress, {
      foreignKey: "district_id",
      as: "customerAddresses",
    });
  };

  return District;
};
