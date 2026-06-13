module.exports = (sequelize, DataTypes) => {
  const VenueType = sequelize.define("VenueType", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },

    venueId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },

    typeId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  });

  VenueType.associate = (models) => {
    VenueType.belongsTo(models.Venue, {
      foreignKey: "venueId",
      as: "venue",
    });
    VenueType.belongsTo(models.types, {
      foreignKey: "typeId",
      as: "type",
    });
  };

  return VenueType;
};
