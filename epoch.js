#!/usr/bin/env bun
const input = process.argv.slice(2).join(' ');
const ts = input ? new Date(input) : new Date();
console.log(Math.floor(ts.getTime() / 1000));
