/* eslint-disable no-unused-vars, no-prototype-builtins */
const bookPrototype = {
  getPrice() {
    return this.price;
  },
  getInfo() {
    return `${this.title} by ${this.author}`;
  },
  addRating(stars) {
    this.rating.push(stars);
  },
  getRating() {
    if (this.rating.length === 0) return 0;
    let totalstars=0;
    for (let i=0;i<this.rating.length;i++){
        totalstars+=this.rating[i].length;
    }
    return totalstars/this.rating.length
  }
};

function createBook(id, title, author, price) {
  const book = Object.create(bookPrototype);
  book.id = id;
  book.title = title;
  book.author = author;
  book.price = price;
  book.rating = [];
  return book;
}
