import db from '../db/dbConfig.js';

export default class MilkRate {
  constructor(customer_id, month, cow_rate, buffalo_rate, mix_rate) {
    this.customer_id = customer_id;
    this.month = month;
    this.cow_rate = cow_rate;
    this.buffalo_rate = buffalo_rate;
    this.mix_rate = mix_rate;
  }

  createMilkRate() {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO milkrate (customer_id, month, cow_rate, buffalo_rate, mix_rate) VALUES (?, ?, ?, ?, ?)",
        [this.customer_id, this.month, this.cow_rate, this.buffalo_rate, this.mix_rate],
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
    });
  }

  static getMilkRateById(milkrate_id) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM milkrate WHERE id = ?",
        [milkrate_id],
        (err, result) => {
          if (err) return reject(err);
          resolve(result[0]);
        }
      );
    });
  }

  static getRateByCustomerAndMonth(customer_id, month) {
    return new Promise((resolve, reject) => {
      console.log("SELECT * FROM milkrate WHERE customer_id =", customer_id, "AND month = ", month);
      db.query(
         "SELECT * FROM milkrate WHERE customer_id= ? AND month = ?",
        [customer_id, month],
        (err, result) => {       
          if (err) return reject(err);
          resolve(result);
        }
      );
    });
  }

  static getMilkRate(customer_id) {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT * FROM milkrate WHERE customer_id = ?",
        [customer_id],
        (err, results) => {
          if (err) return reject(err);
          resolve(results);
        }
      );
    });
  }

  static updateMilkQuantityAndAmount(id, milk_quantity, total_amount) {
  return new Promise((resolve, reject) => {
    const sql = `
      UPDATE milkinfo 
      SET milk_quantity = ?, total_amount = ? 
      WHERE id = ?
    `;
    db.query(sql, [milk_quantity, total_amount, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}

// Fetch milkinfo entry by ID
static getMilkInfoById(id) {
  return new Promise((resolve, reject) => {
    const sql = `SELECT * FROM milkinfo WHERE id = ?`;
    db.query(sql, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result[0]);
    });
  });
}
}
