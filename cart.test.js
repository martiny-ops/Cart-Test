const { calcularTotal } = require('./cart.js');

test('suma de los precios 10+20+30', () => {
  expect(calcularTotal([10,20,30])).toBe(60);
});

test('suma de los precios 5+5', () => {
  expect(calcularTotal([5,5])).toBe(10);
});
 const{applyDiscount}= require('./cart.js')

 test('Aplicar 10% de descuento a 100', ()=>{
    expect(applyDiscount(100, 10)).toBe(90)
 })

  test('Aplicar 50% de descuento a 200', ()=>{
    expect(applyDiscount(200,50)).toBe(100)
 })

 test('suma del array vacio', () => {
  expect(calcularTotal([])).toBe(0)//es 0 pporque el array se encuentra vacio
});
test('suma de un valor', () => {
  expect(calcularTotal([42])).toBe(42);
});
