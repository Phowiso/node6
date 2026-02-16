const axios = require('axios');
const { Parser } = require('xml2js');

const parser = new Parser({ explicitArray: false, ignoreAttrs: false });

async function getDynamicRates(fromDate, toDate, valCode) {
  const url = `https://www.cbr.ru/scripts/XML_dynamic.asp?date_req1=${fromDate}&date_req2=${toDate}&VAL_NM_RQ=${valCode}`;
  const response = await axios.get(url);
  const result = await parser.parseStringPromise(response.data);
  const records = result.ValCurs.Record || [];
  const rates = records.map(r => ({
    date: r.$.Date,
    nominal: parseInt(r.Nominal),
    value: parseFloat(r.Value.replace(',', '.'))
  }));
  return rates;
}

module.exports = { getDynamicRates };