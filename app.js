class Media
{
  constructor (title)
  {
      this._title = title;
      this._ratings = [];
      this._isCheckOut=false;
  }
  get title()
  {
    return this._title;
  }
  get isCheckedOut()
  {
    return this._isCheckOut;
  }
  get ratings()
  {
    return this._ratings;
  }
  set isCheckedOut(val)
  {
     this._isCheckOut=val;
  }
  toggleCheckOutStatus()
  {
    if(this._isCheckOut)
      this._isCheckOut=false;
    else 
      this._isCheckOut=true;
  }
  getAverageRating()
  {
    const sum = this._ratings.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
    const avg = sum/ this._ratings.length;
     return avg;
  }
   addRating(item)
  {
      this._ratings.push(item);
  }
}

class Book extends Media
{
  constructor (title,author,pages)
  {
     super(title);
      this._author = author;
      this._pages=pages;
  }  
  get author()
  {
    return this._author;
  }
  get pages()
  {
    return this._pages;
  }
}

class Movie extends Media
{
  constructor (title,director,runtime)
  {
     super(title);
      this._director= director;
      this._runTime=runtime;
  }
  get director()
  {
    return this._director;
  }
  get runtime()
  {
    return this._runTime;
  }  
}

class CD extends Media
{
  constructor (title,director,songs)
  {
     super(title);
      this._artist= artist;
      this._songs=songs;
  }
  get artist()
  {
    return this._artist;
  }
  get songs()
  {
    return this._songs;
  }  
}

const historyOfEverything = new Book('A Short History of Nearly Everything','Bill Bryson',544);
historyOfEverything.toggleCheckOutStatus();
console.log("Book Status "+ historyOfEverything.isCheckedOut);
historyOfEverything.addRating(4);
historyOfEverything.addRating(5);
historyOfEverything.addRating(6);
console.log("Book Avg "+ historyOfEverything.getAverageRating());

const speed = new Book('Speed','Jan de Bont',116);
speed.toggleCheckOutStatus();
console.log("Movie Status "+ speed.isCheckedOut);
speed.addRating(1);
speed.addRating(1);
speed.addRating(5);
console.log("Movie Avg "+ speed.getAverageRating());


