module.exports = (sequelize, DataTypes) => {
  const Region = sequelize.define("Region", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Region.associate = (models) => {
    Region.hasMany(models.District, {
      foreignKey: "regionId",
      as: "districts",
    });
    Region.hasMany(models.Venue, {
      foreignKey: "regionId",
      as: "venues",
    });
    Region.hasMany(models.CustomerAddress, {
      foreignKey: "region_id",
      as: "customerAddresses",
    });
  };

  return Region;
};
