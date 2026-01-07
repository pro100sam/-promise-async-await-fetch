readConfig('/etc/app.json', (err, cfg) => console.log(err ? err.message : cfg)); // {path: '/etc/app.json }
readConfig(42, (err) => console.log(err)); // Error

function readConfig(path, callback) {
  if (typeof path === 'string') callback(null, { path: path });
  else callback(Error());
}
