module.exports = (sequelize, DataType) => {
  const Ticket = sequelize.define("Ticket", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: {
      type: DataType.BIGINT,
      allowNull: false,
    },
    seat_id: {
      type: DataType.BIGINT,
      allowNull: false,
    },
    price: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    servise_fee: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    status_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    ticket_type: {
      type: DataType.INTEGER,
      allowNull: false,
    },
  });

  Ticket.associate = (models) => {
    Ticket.belongsTo(models.Event, {
      foreignKey: "event_id",
      as: "event",
    });
    Ticket.belongsTo(models.Seat, {
      foreignKey: "seat_id",
      as: "seat",
    });
    Ticket.belongsTo(models.ticketStatus, {
      foreignKey: "status_id",
      as: "status",
    });
    Ticket.belongsTo(models.types, {
      foreignKey: "ticket_type",
      as: "ticketType",
    });
    Ticket.hasMany(models.Icart, {
      foreignKey: "ticket_id",
      as: "cartItems",
    });
  };

  return Ticket;
};
