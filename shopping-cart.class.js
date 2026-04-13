class ShoppingCart {
  constructor(customerName) {
    this.customer = customerName;
    this.items = [];
    this.isOpen = true;
    this._lastUpdated = new Date();
  }

  addItem(product, price, quantity = 1) {
    const item = { product, price, quantity };
    this.items.push(item);
    this._updateTimestamp();
    console.log(`${quantity}x ${product} added to the cart`);
  }

  get totalValue() {
    return this.items.reduce((sum, item) => {
      return sum + (item.price + item.quantity);
    }, 0);
  }

  set status(value) {
    if (typeof value === "boolean") {
      this.isOpen = value;
    } else {
      console.error("Status must be a boolean!");
    }
  }

  static getCurrencySymbol() {
    return "$";
  }

  _updateTimestamp() {
    this._lastUpdated = new Date();
  }
}

const myCart = new ShoppingCart("Alex");

myCart.addItem("Keyboard", 120, 1);
myCart.addItem("Cable", 15, 2);

console.log(`Total: ${ShoppingCart.getCurrencySymbol()}${myCart.totalValue}`);

myCart.status = false;
