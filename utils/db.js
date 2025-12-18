const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("bookappointment", "root", "Google@123", {
  host: "localhost",
  dialect: "mysql",  
});

sequelize.authenticate()
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

module.exports = sequelize;
