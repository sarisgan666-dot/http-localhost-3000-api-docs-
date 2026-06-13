const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Admin = require("./admin.models")(sequelize, Sequelize);
const Bookingcart = require("./bookingcart.models")(sequelize, Sequelize);
const Cart = require("./Cart.models")(sequelize, Sequelize);
const cusCart = require("./cusCart.models")(sequelize, Sequelize);
const Customer = require("./customer.models")(sequelize, Sequelize);
const CustomerAddress = require("./customer2.models")(sequelize, Sequelize);
const Delivery = require("./delivery.models")(sequelize, Sequelize);
const District = require("./district.models")(sequelize, Sequelize);
const Event = require("./event.models")(sequelize, Sequelize);
const EventType = require("./eventType.models")(sequelize, Sequelize);
const HumanCategory = require("./human.models")(sequelize, Sequelize);
const lang = require("./lang.models")(sequelize, Sequelize);
const Payment = require("./Payment.model")(sequelize, Sequelize);
const Region = require("./region.models")(sequelize, Sequelize);
const Seat = require("./seat.models")(sequelize, Sequelize);
const SeatType = require("./seattype.models")(sequelize, Sequelize);
const Ticket = require("./ticket.models")(sequelize, Sequelize);
const ticketStatus = require("./ticketStatus.models")(sequelize, Sequelize);
const types = require("./types.models")(sequelize, Sequelize);
const Venue = require("./venue.models")(sequelize, Sequelize);
const VenuePhoto = require("./VenuePhoto.models")(sequelize, Sequelize);
const VenueType = require("./venuetype.models")(sequelize, Sequelize);
const Icart = require("./Icart.models")(sequelize, Sequelize);

// associate bor bo‘lsa ishlaydi
Bookingcart.associate(sequelize.models);
Cart.associate(sequelize.models);
cusCart.associate(sequelize.models);
Customer.associate(sequelize.models);
CustomerAddress.associate(sequelize.models);
Delivery.associate(sequelize.models);
District.associate(sequelize.models);
Event.associate(sequelize.models);
EventType.associate(sequelize.models);
HumanCategory.associate(sequelize.models);
lang.associate(sequelize.models);
Payment.associate(sequelize.models);
Region.associate(sequelize.models);
Seat.associate(sequelize.models);
SeatType.associate(sequelize.models);
Ticket.associate(sequelize.models);
ticketStatus.associate(sequelize.models);
types.associate(sequelize.models);
Venue.associate(sequelize.models);
VenuePhoto.associate(sequelize.models);
VenueType.associate(sequelize.models);
Icart.associate(sequelize.models);

module.exports = {
  sequelize,
  Admin,
  Booking: Bookingcart,
  Bookingcart,
  Cart,
  cusCart,
  Customer,
  Customer2: CustomerAddress,
  CustomerAddress,
  Delivery,
  District,
  Event,
  EventType,
  HumanCategory,
  Lang: lang,
  lang,
  Payment,
  Region,
  Seat,
  SeatType,
  Ticket,
  ticketStatus,
  TicketStatus: ticketStatus,
  types,
  Venue,
  VenuePhoto,
  VenueType,
  Icart,
};
