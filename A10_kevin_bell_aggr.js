// 1. Find the number of employees that are associated with orders shipped to France or Brazil.
db.orders.aggregate([
  {
    $match: {
      $or: [
        { "ShipCountry": "France" },
        { "ShipCountry": "Brazil" }
      ]
    }
  },
  {
    $group: {
      _id: null,
      totalEmployees: { $sum: 1 }
    }
  }
]);

// 2. Find the company name and customer id of all the customers who ordered products with the name "Manjimup Dried Apples" or "Chang" ordered by the company name in ascending order.
db.orders.aggregate([
  {
    $match: {
      $or: [
        { "OrderDetails.ProductName": "Manjimup Dried Apples" },
        { "OrderDetails.ProductName": "Chang" }
      ]
    }
  },
  {
    $project: {
      _id: 0,
      CompanyName: 1,
      CustomerID: 1
    }
  },
  {
    $sort: {
      CompanyName: 1
    }
  }
]);

// 3. Find the shipping country and the number of customers per each shipping country.
db.orders.aggregate([
  {
    $group: {
      _id: "$ShipCountry",
      numberOfCustomers: { $sum: 1 }
    }
  }
]);

// 4. Find all the orders for which the total order amount is greater than 500. Just look into unit price and quantity to calculate the total order amount. Don't worry about the discount.
db.orders.aggregate([
  {
    $unwind: "$OrderDetails"
  },
  {
    $group: {
      _id: "$_id",
      totalAmount: { $sum: { $multiply: ["$OrderDetails.UnitPrice", "$OrderDetails.Quantity"] } }
    }
  },
  {
    $match: {
      totalAmount: { $gt: 500 }
    }
  }
]);
