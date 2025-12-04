const { parseCron } = require('../index');

describe('parseCron', () => {
  test('parses the example from the specification', () => {
    const input = '*/15 0 1,15 * 1-5 /usr/bin/find';
    const out = parseCron(input);

    expect(out.minute).toBe('0 15 30 45');
    expect(out.hour).toBe('0');
    expect(out['day of month']).toBe('1 15');
    expect(out.month).toBe('1 2 3 4 5 6 7 8 9 10 11 12');
    expect(out['day of week']).toBe('1 2 3 4 5');
    expect(out.command).toBe('/usr/bin/find');
  });

  test('parses explicit single values and command', () => {
    const input = '5 0 1 1 0 /bin/echo';
    const out = parseCron(input);

    expect(out.minute).toBe('5');
    expect(out.hour).toBe('0');
    expect(out['day of month']).toBe('1');
    expect(out.month).toBe('1');
    expect(out['day of week']).toBe('0');
    expect(out.command).toBe('/bin/echo');
  });

  test('parses comma lists and sorts/uniques values', () => {
    const input = '1,5,1,3 2 10 12 0 /app/run';
    const out = parseCron(input);

    expect(out.minute).toBe('1 3 5');
    expect(out.hour).toBe('2');
    expect(out['day of month']).toBe('10');
    expect(out.month).toBe('12');
    expect(out['day of week']).toBe('0');
    expect(out.command).toBe('/app/run');
  });

  test('parses step expressions like */20', () => {
    const input = '*/20 * * * * /bin/step';
    const out = parseCron(input);

    expect(out.minute).toBe('0 20 40');
    expect(out.hour).toBe(Array.from({length:24}, (_,i) => i).join(' '));
    expect(out['day of month']).toBe(Array.from({length:31}, (_,i) => i+1).join(' '));
    expect(out.month).toBe(Array.from({length:12}, (_,i) => i+1).join(' '));
    expect(out['day of week']).toBe(Array.from({length:7}, (_,i) => i).join(' '));
  });

  test('ignores out-of-range numeric items and non-numeric garbage', () => {
    const input = '61 25 0 13 7 /bin/ignore';
    const out = parseCron(input);

    expect(out.minute).toBe('');
    expect(out.hour).toBe('');
    expect(out['day of month']).toBe('');
    expect(out.month).toBe('');
    expect(out['day of week']).toBe('');
    expect(out.command).toBe('/bin/ignore');
  });

  test('handles mixed lists with ranges and numbers', () => {
    const input = '1,3-5,2 */6 7,10-12 2,4-5 0 /bin/mix';
    const out = parseCron(input);

    expect(out.minute).toBe('1 2 3 4 5');
    expect(out.hour).toBe('0 6 12 18');
    expect(out['day of month']).toBe('7 10 11 12');
    expect(out.month).toBe('2 4 5');
    expect(out['day of week']).toBe('0');
  });

  test('trims input and handles extra spaces', () => {
    const input = '  *   *   *   *   *    /bin/space  ';
    const out = parseCron(input);

    expect(out.minute.split(' ').length).toBe(60);
    expect(out.command).toBe('/bin/space');
  });
});