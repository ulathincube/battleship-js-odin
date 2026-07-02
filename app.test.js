import { describe, expect, test } from 'vitest';

import Ship from './app';

describe('Battleship', () => {
  test('Ship Class exists', () => {
    expect(Ship).toBeDefined();
  });

  test('ship instance has length property', () => {
    expect(new Ship()).toHaveProperty('length');
  });

  test('ship instance has isSunk property', () => {
    expect(new Ship()).toHaveProperty('isSunk');
  });

  test('ship instance has timesHit property', () => {
    expect(new Ship()).toHaveProperty('timesHit');
  });
});
