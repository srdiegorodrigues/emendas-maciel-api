"use strict";

const ADDRESS_COLUMNS = (Sequelize) => ({
  mobile_phone:  { type: Sequelize.STRING(20), allowNull: true, after: "phone" },
  postal_code:   { type: Sequelize.STRING(20), allowNull: true },
  street:        { type: Sequelize.STRING(100), allowNull: true },
  house_number:  { type: Sequelize.STRING(20), allowNull: true },
  complement:    { type: Sequelize.STRING(100), allowNull: true },
  neighborhood:  { type: Sequelize.STRING(100), allowNull: true },
  city:          { type: Sequelize.STRING(100), allowNull: true },
  state:         { type: Sequelize.STRING(2), allowNull: true },
  country:       { type: Sequelize.STRING(60), allowNull: true, defaultValue: "Brasil" },
});

module.exports = {
  async up(queryInterface, Sequelize) {
    const cols = ADDRESS_COLUMNS(Sequelize);
    for (const [col, def] of Object.entries(cols)) {
      await queryInterface.addColumn("users", col, def);
    }
  },

  async down(queryInterface) {
    const cols = ["mobile_phone", "postal_code", "street", "house_number",
                  "complement", "neighborhood", "city", "state", "country"];
    for (const col of cols) {
      await queryInterface.removeColumn("users", col);
    }
  },
};
