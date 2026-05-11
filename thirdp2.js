import http from 'k6/http';

const user = {
    "username" : "test",
    "password" : "1234",
}

export default function(){
    http.get('https://test.k6.io');
    http.get('https://test.k6.io/contacts.php');
}