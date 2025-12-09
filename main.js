import { Cachearoo } from 'cachearoo'

const cro = new Cachearoo({ bucket: 'sesame-devices' });
cro.list().then(keys => {
  console.log('Keys in bucket:', keys);
}).catch(err => {
  console.error('Error listing keys:', err);
});