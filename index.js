const http = require('http');

const PATH = '/kmrnalimov_gmail_com';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

const lcm = (xs, ys) => {
  if (!/^\d+$/.test(xs ?? '') || !/^\d+$/.test(ys ?? '')) return 'NaN';
  const x = BigInt(xs);
  const y = BigInt(ys);
  if (x === 0n || y === 0n) return 'NaN';
  return String((x / gcd(x, y)) * y);
};

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.replace(/\/+$/, '') !== PATH) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(lcm(url.searchParams.get('x'), url.searchParams.get('y')));
  })
  .listen(process.env.PORT || 3000);
