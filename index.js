/*
 * TemplateString - Simple template strings
 * Copyright (c) Abdulsamii Ajala (jalasem)
 * https://github.com/jalasem/templateString/
 *
 * Released under the MIT license
 * https://github.com/jalasem/templateString/blob/master/LICENSE
 */

/**
 * Processes a template string by interpolating values based on a given configuration.
 * 
 * @param {string} template - Template string to be processed.
 * @param {object} values - Variables to be interpolated into the template.
 * @param {object} config - Configurations for template interpolation with defaults.
 * @returns {string} - The processed template string.
 */
const processTemplate = (template, values, config = {}) => {
  const {
    openingbracket, closingbracket,
    openingBracket = openingbracket,
    closingBracket = closingbracket,
    trim
  } = { ...settings(), ...config };
  const flattenedValues = flattenObj(values);

  if (typeof flattenedValues !== 'object' || Array.isArray(flattenedValues)) {
    return template;
  }

  const space = trim ? '\\s*' : '';
  const start = escapeRegExp(openingBracket) + space;
  const end = space + escapeRegExp(closingBracket);

  return Object.entries(flattenedValues).reduce((acc, [key, value]) => {
    const regex = new RegExp(start + escapeRegExp(key) + end, 'g');
    return acc.replace(regex, typeof value === 'string' ? () => value : value);
  }, template);
};

/**
 * Escapes special characters in a string for use in a regular expression.
 * 
 * @param {string} str - String to be escaped.
 * @returns {string} - Escaped string.
 */
const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Flattens a nested object into a single-level object with dot-separated keys.
 * 
 * @param {object} obj - Object to be flattened.
 * @returns {object} - Flattened object.
 */
const flattenObj = (obj, base = '', result = {}) => {
  Object.entries(obj).forEach(([key, value]) => {
    const newKey = base ? `${base}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      flattenObj(value, newKey, result);
    } else {
      result[newKey] = value;
    }
  });
  return result;
};

/**
 *
 * @returns {object} default configurations or settings
 */
const settings = () => {
  return {
    openingbracket: '{',
    closingbracket: '}',
    trim: true // auto trim excess white spaces between key value and brackets
  }
}

module.exports = processTemplate
