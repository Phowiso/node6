const axios = require('axios');
const { Parser } = require('xml2js');

const parser = new Parser({ explicitArray: false, ignoreAttrs: false });

async function getRatesOnDate(date = null) {
  let url = 'https://www.cbr.ru/scripts/XML_daily.asp';
  if (date) {
    url += `?date_req=${date}`;
  }
  const response = await axios.get(url);
  const result = await parser.parseStringPromise(response.data);
  const valutes = result.ValCurs.Valute || [];
  const rates = valutes.map(v => ({
    id: v.$.ID,
    numCode: v.NumCode,
    charCode: v.CharCode,
    nominal: parseInt(v.Nominal),
    name: v.Name,
    value: parseFloat(v.Value.replace(',', '.'))
  }));
  return {
    date: result.ValCurs.$.Date,
    rates
  };
}

module.exports = { getRatesOnDate };