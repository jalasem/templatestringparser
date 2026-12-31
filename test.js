const { test } = require('node:test');
const assert = require('node:assert/strict');
const parse = require('./index');

test('replaces repeated variables and leaves unknown placeholders intact', () => {
  assert.equal(parse('Hi {name}!\n{ name } {other}', { name: 'Dave' }),
    'Hi Dave!\nDave {other}');
});

test('handles nested values without treating dots as wildcards', () => {
  assert.equal(parse('{user.name} {userXname}', { user: { name: 'Ada' } }),
    'Ada {userXname}');
});

test('preserves zero, false and empty strings', () => {
  assert.equal(parse('{n}/{flag}/{empty}', { n: 0, flag: false, empty: '' }),
    '0/false/');
});

test('trim can be disabled without specifying delimiters', () => {
  assert.equal(parse('{ name }/{name}', { name: 'Ada' }, { trim: false }),
    '{ name }/Ada');
});

test('accepts the documented lowercase delimiter options', () => {
  const config = { openingbracket: '${', closingbracket: '}' };
  assert.equal(parse('${ name } {name}', { name: 'Ada' }, config), 'Ada {name}');
});

test('keeps support for camelCase and multi-character delimiters', () => {
  const config = { openingBracket: '[[', closingBracket: ']]' };
  assert.equal(parse('[[ name ]] [[name]]', { name: 'Ada' }, config), 'Ada Ada');
});

test('keys and replacement text are literal', () => {
  assert.equal(parse('{a+b} {aab}', { 'a+b': '$&' },
    { openingBracket: '{', closingBracket: '}', trim: true }), '$& {aab}');
});

test('empty input and empty values do not add text', () => {
  assert.equal(parse('', { name: 'Ada' }), '');
  assert.equal(parse('{name}', {}), '{name}');
});

test('retains replacement callbacks for function values', () => {
  const config = { openingBracket: '{', closingBracket: '}', trim: true };
  assert.equal(parse('{n}', { n: () => 'one' }, config), 'one');
});
