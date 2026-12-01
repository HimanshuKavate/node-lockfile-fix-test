const minimist = require('minimist');
const mkdirp = require('mkdirp');
const _ = require('lodash');

const args = minimist(process.argv.slice(2));
const dir = args.dir || 'out';

mkdirp.sync(dir);
console.log(_.template('Hello <%= name %>, files go to <%= dir %>')({ name: args.name || 'world', dir }));
