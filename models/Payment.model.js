module.exports = (sequelize, DataType) => {
  const Payment = sequelize.define("Payment", {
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

  Payment.associate = (models) => {
    Payment.hasMany(models.Bookingcart, {
      foreignKey: "payment_method_id",
      as: "bookings",
    });
  };

  return Payment;
};
