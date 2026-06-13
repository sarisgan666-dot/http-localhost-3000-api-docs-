module.exports = (sequelize, DataType) => {
  const Icart = sequelize.define("Icart", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    ticket_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    cart_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
  });

  Icart.associate = (models) => {
    Icart.belongsTo(models.Ticket, {
      foreignKey: "ticket_id",
      as: "ticket",
    });
    Icart.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "cart",
    });
  };

  return Icart;
};
