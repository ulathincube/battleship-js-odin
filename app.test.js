import { describe, expect, test, beforeEach } from 'vitest';

import Ship from './app';

describe('Battleship', () => {
  test('Ship Class exists', () => {
    expect(Ship).toBeDefined();
  });

  test('ship instance has length property', () => {
    expect(new Ship()).toHaveProperty('length');
  });

  test('ship instance has isSunk property', () => {
    expect(new Ship()).toHaveProperty('hasSunk');
  });

  test('ship instance has timesHit property', () => {
    expect(new Ship()).toHaveProperty('timesHit');
  });

  test('ship instance has hit property', () => {
    expect(new Ship()).toHaveProperty('hit');
  });

  test('hit increases the timesHit by 1', () => {
    const ship = new Ship();
    ship.hit();
    expect(ship.timesHit).toEqual(1);
  });

  test('isSunk function is defined', () => {
    expect(new Ship()).toHaveProperty('isSunk');
  });

  test('isSunk returns false when ship has less hits than length', () => {
    expect(new Ship().isSunk()).toBe(false);
  });

  test('isSunk returns true when hits are greater or equal to length', () => {
    const ship = new Ship();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});
