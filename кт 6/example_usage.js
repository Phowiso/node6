const { getRatesOnDate } = require('./current_rates');
const { getDynamicRates } = require('./dynamic_rates');

(async () => {
  const today = await getRatesOnDate();
  console.log('Сегодняшние курсы:', today);

  const specific = await getRatesOnDate('16/02/2026');
  console.log('Курсы на 16.02.2026:', specific);

  const usdHistory = await getDynamicRates('01/02/2026', '16/02/2026', 'R01235');
  console.log('Динамика USD:', usdHistory);

  const eurHistory = await getDynamicRates('01/02/2026', '16/02/2026', 'R01239');
  console.log('Динамика EUR:', eurHistory);
})();