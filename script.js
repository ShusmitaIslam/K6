import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
  vus: 5,      // Virtual Users (concurrent users)
  duration: '10s', // Total test duration
};

export default function () {
  let res = http.get('https://test.k6.io');
  
  // Check if response status is 200
  check(res, { 'status is 200': (r) => r.status === 200 });
  
  sleep(1); // wait 1 second before next iteration
}
