const { allow } = require('joi');

module.exports = (sequelize, DataType) => {
  const Cart = sequelize.define("Cart", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    
    customer_id: {
      type: DataType.BIGINT,
      allowNull: true,
    },


    finishedAt: {
      type: DataType.DATE,
      allowNull: true,
    },

    status_id: DataType.INTEGER,
  }, {
    timestamps: true
  });

  Cart.associate = (models) => {
    Cart.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });
    Cart.belongsTo(models.ticketStatus, {
      foreignKey: "status_id",
      as: "status",
    });
    // cart_item
    Cart.hasMany(models.Icart, {
      foreignKey: "cart_id",
      as: "items",
    });
    // booking
    Cart.hasMany(models.Bookingcart, {
      foreignKey: "cart_id",
      as: "bookings",
    });
  };

  return Cart;
};
