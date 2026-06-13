module.exports = (sequelize, DataTypes) => {
  const lang = sequelize.define("lang", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  lang.associate = (models) => {
    lang.hasMany(models.Event, {
      foreignKey: "lang_id",
      as: "events",
    });
  };

  return lang;
};
