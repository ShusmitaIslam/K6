import http from 'k6/http';
export default function () {
  http.get('https://test.k6.io');          // home
  http.get('https://test.k6.io/login');    // login page
  http.get('https://test.k6.io/dashboard');// dashboard
}
//user journey performance