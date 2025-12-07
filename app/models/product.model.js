const sql = require("./db.js");

// ต้องมีบรรทัดนี้ก่อนถึงจะใช้ Product ได้
const Product = function(products) {
  this.pro_name = products.pro_name;
  this.price = products.price;
  this.cat_id = products.cat_id;
};

// GET ALL
Product.getAll = result => {
  sql.query("SELECT * FROM products", (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }
    result(null, res);
  });
};

// CREATE
Product.create = (newProduct, result) => {
  sql.query("INSERT INTO products SET ?", newProduct, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    result(null, { id: res.insertId, ...newProduct });
  });
};

// UPDATE
Product.updateById = (id, products, result) => {
  sql.query(
    "UPDATE products SET pro_name = ?, price = ?, cat_id = ? WHERE id = ?",
    [products.pro_name, products.price, products.cat_id, id],
    (err, res) => {
      if (err) {
        console.log("error: ", err);
        result(null, err);
        return;
      }
      if (res.affectedRows == 0) {
        result({ kind: "not_found" }, null);
        return;
      }
      result(null, { id: id, ...products });
    }
  );
};

// DELETE
Product.remove = (id, result) => {
  sql.query("DELETE FROM products WHERE id = ?", id, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }
    if (res.affectedRows == 0) {
      result({ kind: "not_found" }, null);
      return;
    }
    result(null, { message: "Product was deleted successfully!" });
  });
};

module.exports = Product;  // ต้องมีบรรทัดนี้