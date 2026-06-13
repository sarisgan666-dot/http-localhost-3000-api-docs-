module.exports = (sequelize, DataTypes) => {
  const HumanCategory = sequelize.define(
    "HumanCategory",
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

      start_age: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },

      finish_age: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },

      gender: {
        type: DataTypes.ENUM("male", "female"),
        allowNull: false,
      },
    },
    {
      tableName: "human_category",
      timestamps: false,
    },
  );

  HumanCategory.associate = (models) => {
    HumanCategory.hasMany(models.Event, {
      foreignKey: "human_category_id",
      as: "events",
    });
  };

  return HumanCategory;
};
