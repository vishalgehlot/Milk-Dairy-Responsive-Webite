import db from '../db/dbConfig.js';

export default class MilkInfo {
  constructor(customer_id, milkrate_id, month, daytype, milk_type, milk_quantity, total_amount) {
    this.customer_id = customer_id;
    this.milkrate_id = milkrate_id;
    this.month = month;
    this.daytype = daytype;
    this.milk_type = milk_type;
    this.milk_quantity = milk_quantity;
    this.total_amount = total_amount;
  }

  createMilkInfo() {
    return new Promise((resolve, reject) => {
      db.getConnection((err, con) => {
        if (err) return reject(err);
        const sql = "INSERT INTO milkinfo (customer_id,milkrate_id,month,daytype, milk_type, milk_quantity, total_amount) VALUES (?,?,?,?,?,?,?)";
        con.query(sql, [this.customer_id, this.milkrate_id, this.month, this.daytype, this.milk_type, this.milk_quantity, this.total_amount], (err, result) => {
          con.release();
          if (err) return reject(err);
          return resolve(result);
        });
      });
    });
  }

  static checkDuplicateEntry(customer_id, month, daytype, milk_type) {
    return new Promise((resolve, reject) => {
      const sql = "SELECT * FROM milkinfo WHERE customer_id = ? AND month = ? AND daytype = ? AND milk_type = ?";
      db.query(sql, [customer_id, month, daytype, milk_type], (err, results) => {
        if (err) return reject(err);
        resolve(results.length > 0);
      });
    });
  }

  static getMilkInfoById(id) {
  return new Promise((resolve, reject) => {
    const sql = `SELECT * FROM milkinfo WHERE id = ?`;
    db.query(sql, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result[0]);
    });
  });
  }

  static getMilkRate(customer_id, milk_type) {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM milkrate WHERE customer_id = ? AND milkrate_id=?", [customer_id,milkrate_id], (err, results) => {
        if (err) return reject(err);

        if (results.length === 0) {
          return reject(new Error('Milk rate not found for this customer'));
        }

        const milkRate = results[0];
        let rate;
        if (milk_type === 'cow_milk') {
          rate = milkRate.cow_rate;
        } else if (milk_type === 'buffalo_milk') {
          rate = milkRate.buffalo_rate;
        } else if (milk_type === 'mix_milk') {
          rate = milkRate.mix_rate;
        } else {
          return reject(new Error('Invalid milk type'));
        }

        if (isNaN(rate)) {
          return reject(new Error('Invalid milk rate'));
        }
        resolve(rate);
      });
    });
  }
//FITER
  static getMilkInfoByCustomer(customer_id ) {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM milkinfo WHERE customer_id = ?", [customer_id], (err, results) => {
      if (err) return reject('ERRROR MESSAGE INDICATE',err);
      resolve(results); 
    });
  });
}

  static updateMilkQuantityAndAmount(customer_id, milk_quantity, total_amount) {
    return new Promise((resolve, reject) => {
      console.log('BEFORE UPDATE DATA FIELDS ',customer_id, milk_quantity, total_amount);
      const sql = `
      UPDATE milkinfo SET milk_quantity = ?, total_amount = ? WHERE id = ? `;
      console.log('AFTER UPDATE DATA FIELDS ',customer_id, milk_quantity, total_amount);
      db.query(sql, [milk_quantity, total_amount, customer_id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }
  
}