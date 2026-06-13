module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define(
    "Venue",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      location: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      site: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      phone: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      schema: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      regionId: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },

      districtId: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },
    },
    {
      tableName: "venue",
      timestamps: false,
    },
  );

  Venue.associate = (models) => {
    Venue.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "region",
    });
    Venue.belongsTo(models.District, {
      foreignKey: "districtId",
      as: "district",
    });
    Venue.hasMany(models.Event, {
      foreignKey: "venue_id",
      as: "events",
    });
    Venue.hasMany(models.Seat, {
      foreignKey: "venue_id",
      as: "seats",
    });
    Venue.hasMany(models.VenuePhoto, {
      foreignKey: "venueId",
      as: "photos",
    });
    Venue.hasMany(models.VenueType, {
      foreignKey: "venueId",
      as: "venueTypes",
    });
  };

  return Venue;
};        