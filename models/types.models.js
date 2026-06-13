module.exports = (sequelize, DataTypes) => {
  const types = sequelize.define("types", {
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

  types.associate = (models) => {
    types.hasMany(models.VenueType, {
      foreignKey: "typeId",
      as: "venueTypes",
    });
   
  };

  return types;
};
