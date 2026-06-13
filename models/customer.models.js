module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    "Customer",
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

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      address: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "customers",
      timestamps: true,
    },
  );

  Customer.associate = (models) => {
    // customer_card
    Customer.hasMany(models.cusCart, {
      foreignKey: "customer_id",
      as: "cards",
    });
    // customer_address
    Customer.hasMany(models.CustomerAddress, {
      foreignKey: "customer_id",
      as: "addresses",
    });
    // cart
    Customer.hasMany(models.Cart, {
      foreignKey: "customer_id",
      as: "carts",
    });
    // booking
    Customer.hasMany(models.Bookingcart, {
      foreignKey: "customer_id",
      as: "bookings",
    });
  };

  return Customer;
};
