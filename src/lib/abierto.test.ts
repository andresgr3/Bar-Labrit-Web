import { test } from "node:test";
import assert from "node:assert/strict";
import { estaAbierto, type Horario } from "./abierto.ts";

const horario: Horario = {
  lunes: [["07:00", "14:00"], ["17:00", "22:00"]],
  martes: [],
  miercoles: [["07:00", "14:00"]],
  jueves: [["07:00", "14:00"]],
  viernes: [["18:00", "01:00"]],
  sabado: [["10:00", "14:00"]],
  domingo: [],
};

test("abierto dentro de un tramo", () => {
  assert.equal(estaAbierto(horario, new Date("2026-12-28T09:00:00+01:00")), true);
});

test("cerrado entre los tramos de un horario partido", () => {
  assert.equal(estaAbierto(horario, new Date("2026-12-28T15:00:00+01:00")), false);
});

test("cerrado justo a la hora de cierre", () => {
  assert.equal(estaAbierto(horario, new Date("2026-12-28T14:00:00+01:00")), false);
});

test("cerrado un día de descanso", () => {
  assert.equal(estaAbierto(horario, new Date("2026-12-29T10:00:00+01:00")), false);
});

test("abierto de madrugada si el día anterior cierra después de medianoche", () => {
  assert.equal(estaAbierto(horario, new Date("2027-01-02T00:30:00+01:00")), true);
});

test("cerrado tras el cierre de madrugada", () => {
  assert.equal(estaAbierto(horario, new Date("2027-01-02T01:30:00+01:00")), false);
});

test("usa la hora de Madrid y no la del visitante", () => {
  assert.equal(estaAbierto(horario, new Date("2026-12-28T06:30:00Z")), true);
});

test("respeta el horario de verano", () => {
  assert.equal(estaAbierto(horario, new Date("2026-07-06T07:30:00+02:00")), true);
  assert.equal(estaAbierto(horario, new Date("2026-07-06T06:30:00+02:00")), false);
});

test("sin horario completo devuelve null", () => {
  assert.equal(estaAbierto({ ...horario, lunes: null }, new Date("2026-12-28T09:00:00+01:00")), null);
});
