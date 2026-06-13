module.exports = (sequelize, DataType) => {
  const Delivery = sequelize.define("Delivery", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
  });

  Delivery.associate = (models) => {
    Delivery.hasMany(models.Bookingcart, {
      foreignKey: "delivery_method_id",
      as: "bookings",
    });
  };

  return Delivery;
};
