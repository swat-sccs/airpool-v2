import assert from 'node:assert/strict';
import test from 'node:test';
import { filterPoolsByDestination } from '../lib/pool-search.ts';

const pools = [
    { destination: 'JFK Airport' },
    { destination: 'PHL Airport' },
    { destination: 'Newark' },
];

test('matches partial destinations without regard to case or surrounding spaces', () => {
    assert.deepEqual(filterPoolsByDestination(pools, '  jFk  '), [pools[0]]);
    assert.deepEqual(filterPoolsByDestination(pools, 'airport'), pools.slice(0, 2));
});

test('returns all pools for an empty search and none for an unmatched search', () => {
    assert.deepEqual(filterPoolsByDestination(pools, '   '), pools);
    assert.deepEqual(filterPoolsByDestination(pools, 'Boston'), []);
});
