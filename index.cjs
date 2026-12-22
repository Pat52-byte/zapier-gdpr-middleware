const { version } = require('./package.json');
const zapier = require('zapier-platform-core');
const chiamata_conclusa = require('./triggers/chiamata_conclusa.cjs');
const invia_whatsapp = require('./creates/invia_whatsapp.cjs');

module.exports = {
  version,
  platformVersion: zapier.version,
  triggers: {
    chiamata_conclusa,
  },
  creates: {
    invia_whatsapp,
  },
};
