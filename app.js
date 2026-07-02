class Ship {
  hasSunk = false;
  timesHit = 0;

  constructor(length = 1) {
    this.length = length;
  }

  hit() {
    this.timesHit += 1;
  }

  isSunk() {
    return this.timesHit >= this.length;
  }
}

export default Ship;
