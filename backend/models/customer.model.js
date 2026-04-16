import db from '../db/dbConfig.js';

class Customer {
  constructor(customer_id, fullName, email, phoneNumber, age, address, advanceMoney, startDate) {
    this.customer_id = customer_id;
    this.fullName = fullName;
    this.email = email;
    this.phoneNumber = phoneNumber;
    this.age = age;
    this.address = address;
    this.advanceMoney = advanceMoney;
    this.startDate = startDate;
  }

  createCustomer() {
    return new Promise((resolve, reject) => {
      db.getConnection((err, con) => {
        if (err) return reject(err);

        const sql = "INSERT INTO customer(full_name, email, phone_number, age, address, advance_money, start_date) VALUES (?, ?, ?, ?, ?, ?, ?)";
        con.query(sql, [this.fullName, this.email, this.phoneNumber, this.age, this.address, this.advanceMoney, this.startDate], (err, result) => {
          con.release();
          if (err) return reject(err);
          resolve(result);
        });
      });
    });
  }

  static viewAllCustomers() {
    return new Promise((resolve, reject) => {
      db.getConnection((err, con) => {
        if (err) return reject(err);

        const sql = "SELECT * FROM customer";
        con.query(sql, (err, results) => {
          con.release();
          if (err) return reject(err);
          resolve(results);
        });
      });
    });
  }

  static viewCustomerById(customer_id) {
    return new Promise((resolve, reject) => {
      db.getConnection((err, con) => {
        if (err) return reject(err);

        const sql = "SELECT * FROM customer WHERE customer_id = ?";
        con.query(sql, [customer_id], (err, results) => {
          con.release();
          if (err) return reject(err);
          resolve(results[0]);
        });
      });
    });
  }

  updateCustomer() {
    return new Promise((resolve, reject) => {
      db.getConnection((err, con) => {
        if (err) return reject(err);

        const sql = "UPDATE customer SET full_name = ?, email = ?, phone_number = ?, age = ?, address = ?, advance_money = ?, start_date = ? WHERE customer_id = ?";
        con.query(sql, [this.fullName, this.email, this.phoneNumber, this.age, this.address, this.advanceMoney, this.startDate, this.customer_id], (err, result) => {
          con.release();
          if (err) return reject(err);
          resolve(result);
        });
      });
    });
  }

  static deleteCustomer(customer_id) {
    return new Promise((resolve, reject) => {
      db.getConnection((err, con) => {
        if (err) return reject(err);

        const sql = "DELETE FROM customer WHERE customer_id = ?";
        con.query(sql, [customer_id], (err, result) => {
          con.release();
          if (err) return reject(err);
          resolve(result);
        });
      });
    });
  }
}

export default Customer;
