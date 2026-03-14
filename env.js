//to run this window we need to first set the env values through terminal like
// $env:NODE_ENV="production"
// $env:MY_VARIABLE="test"
// node env.js

console.log('Environment:', process.env.NODE_ENV || 'development');
console.log('Custom variable:', process.env.MY_VARIABLE);
console.log('Database URL:', process.env.DATABASE_URL || 'Not set');