// 1. For the orders shipped by "Federal Shipping", change the phone number of shipper "Federal Shipping" to "111-111-1111".
db.orders.updateMany(
  {
    "ShipVia": "Federal Shipping"
  },
  {
    $set: {
      "Shipper.Phone": "111-111-1111"
    }
  }
);

// 2. For the orders shipped by "Federal Shipping", add a new field called "ContactName" with the value "John Doe".
db.orders.updateMany(
  {
    "ShipVia": "Federal Shipping"
  },
  {
    $set: {
      "ContactName": "John Doe"
    }
  }
);
