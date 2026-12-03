"use strict";

function Accumulator(initValue) {
  this.value = +initValue;

  this.read = function () {
    this.value += +prompt("How much to add?", 0);
  };
}

let accumulator = new Accumulator(1);
accumulator.read();
accumulator.read();
alert(accumulator.value);
