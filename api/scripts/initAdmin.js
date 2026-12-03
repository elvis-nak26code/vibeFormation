require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../src/models/Admin');

(async () => {
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!MONGODB_URI) throw new Error('MONGODB_URI manquant');
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('ADMIN_EMAIL et ADMIN_PASSWORD doivent être définis dans l\'environnement');
  }
  await mongoose.connect(MONGODB_URI);
  const email = ADMIN_EMAIL.toLowerCase();
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log('Un administrateur avec cet email existe déjà. Aucune modification.');
  } else {
    await Admin.create({ email, password: ADMIN_PASSWORD, name: 'Administrateur' });
    console.log(`Administrateur créé: ${email}`);
  }
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
