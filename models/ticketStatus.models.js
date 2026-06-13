module.exports = (sequelize, DataType) => {
  const ticketStatus = sequelize.define("ticketStatus", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
      unique: true,
    },
  });

  ticketStatus.associate = (models) => {
    ticketStatus.hasMany(models.Ticket, {
      foreignKey: "status_id",
      as: "tickets",
    });
    ticketStatus.hasMany(models.Cart, {
      foreignKey: "status_id",
      as: "carts",
    });
    ticketStatus.hasMany(models.Bookingcart, {
      foreignKey: "status_id",
      as: "bookings",
    });
  };

  return ticketStatus;
};
