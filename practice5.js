import http from 'k6/http';

export default function(){
    http.get('https://test.k6.io');
    const payload = {
    username : 'test',
    password : '1234',
    };
    http.post('https://test.k6.io/login.php',payload);
    http.get('https://test.k6.io/contacts.php');
}