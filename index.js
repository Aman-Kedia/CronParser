const parseCron = (cron) => {
  const PARTS_SPECS = [
    { name: "minute", min: 0, max: 59 },
    { name: "hour", min: 0, max: 23 },
    { name: "day of month", min: 1, max: 31 },
    { name: "month", min: 1, max: 12 },
    { name: "day of week", min: 0, max: 6 },
  ];

  let parts = cron.trim().split(/\s+/);
  if (parts.length < 6) {
    console.log("Invalid Cron Expression");
    return;
  }
  const output = { command: parts[5] };
  parts = parts.slice(0, 5);

  const parseVal = (val, name, min, max) => {
    const items = val.split(",");
    const result = [];

    for (const item of items) {
      if (item === "*") {
        for (let i = min; i <= max; i++) {
          result.push(i);
        }
        continue;
      }

      if (item.startsWith("*/")) {
        const step = parseInt(item.slice(2), 10);
        for (let i = min; i <= max; i += step) {
          result.push(i);
        }
        continue;
      }

      if (item.includes("-")) {
        const [startStr, endStr] = item.split("-");
        const start = Math.max(parseInt(startStr, 10), min);
        const end = Math.min(parseInt(endStr, 10), max);

        if (!isNaN(start) && !isNaN(end) && start <= end) {
          for (let i = start; i <= end; i++) {
            result.push(i);
          }
        }
        continue;
      }

      if (!isNaN(item)) {
        const num = parseInt(item, 10);
        if (num >= min && num <= max) {
          result.push(num);
        }
      }
    }

    output[name] = [...new Set(result)].sort((a, b) => a - b).join(" ");
  };

  for (let i = 0; i < parts.length; i++) {
    parseVal(
      parts[i],
      PARTS_SPECS[i].name,
      PARTS_SPECS[i].min,
      PARTS_SPECS[i].max
    );
  }

  return output;
};

function main() {
  if (process.argv.length < 3) {
    console.log("Invalid Cron Statement");
    return;
  }
  const cronArg = process.argv.slice(2).join(" ");
  const expanded = parseCron(cronArg);
  console.log(expanded);
}

if (require.main === module) main();
module.exports = { parseCron };
