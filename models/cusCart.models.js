module.exports = (sequelize, DataType) => {
  const cusCart = sequelize.define("cusCart", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    customer_id: {
      type: DataType.BIGINT,
      allowNull: false,
    },

    name: {
      type: DataType.STRING,
      allowNull: false,
    },

    phone: {
      type: DataType.STRING,
      allowNull: false,
    },

    number: {
      type: DataType.STRING,
      allowNull: false,
    },

    year: {
      type: DataType.INTEGER,
      allowNull: false,
    },

    month: {
      type: DataType.INTEGER,
      allowNull: false,
    },

    is_active: {
      type: DataType.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    is_main: {
      type: DataType.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  });

  cusCart.associate = (models) => {
    cusCart.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });
  };

  return cusCart;
};