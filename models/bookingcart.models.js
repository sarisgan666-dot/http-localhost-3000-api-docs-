module.exports = (sequelize, DataType) => {
  const Bookingcart = sequelize.define("Bookingcart", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    cart_id: { 
      type: DataType.INTEGER,
    },
    customer_id: { 
      type: DataType.INTEGER,
    },
    createdAt: {
      type: DataType.DATE,
      allowNull: false,
      defaultValue: DataType.NOW,
    },
    finished: { 
      type: DataType.BOOLEAN,
      defaultValue: false,
    },
    finishedAt: {
      type: DataType.DATE,
      allowNull: true,
    },
    payment_method_id: {
      type: DataType.INTEGER,
    },
    delivery_method_id: {
      type: DataType.INTEGER,
    },
    discount_coupon_id: {
      type: DataType.INTEGER,
    },
    status_id: {
      type: DataType.INTEGER,
    },  
  }, 
  )
  Bookingcart.associate = (models) => {
    Bookingcart.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });
    Bookingcart.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "cart",
    });
    Bookingcart.belongsTo(models.Payment, {
      foreignKey: "payment_method_id",
      as: "paymentMethod",
    });
    Bookingcart.belongsTo(models.Delivery, {
      foreignKey: "delivery_method_id",
      as: "deliveryMethod",
    });
    Bookingcart.belongsTo(models.ticketStatus, {
      foreignKey: "status_id",
      as: "status",
    });
  };

  ;
  return Bookingcart;
};