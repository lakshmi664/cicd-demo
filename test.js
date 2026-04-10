const { add, subtract } = require('./calculator');
 
test('adds numbers correctly', ()=> {
         expect(add(3,1)).toBe(4);

});

test('subtract numbers correctly', () => {
        expect(subtract(3,1)).toBe(2);

});
