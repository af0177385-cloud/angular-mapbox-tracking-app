import { reducer, initialState } from './reducer';

describe('Redux Reducer', () => {

  it('should return initial state', () => {

    const result = reducer(undefined, { type: 'UNKNOWN' });

    expect(result).toEqual(initialState);

  });

  it('should increment clicks', () => {

    const result = reducer(initialState, { type: 'INCREMENT' });

    expect(result.clicks).toBe(1);

  });

  it('should not mutate state', () => {

    const before = initialState;

    const result = reducer(initialState, { type: 'INCREMENT' });

    expect(before.clicks).toBe(0);
    expect(result.clicks).toBe(1);

  });

});