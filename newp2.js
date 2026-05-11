import http from 'k6/http';

export default function(){
    const payload = JSON.stringify({
        "username" : "test",
        "password" : "1234",
    });
    const params = {
        headers : { 'Content-Type' : 'application/json'},
    };
    http.post('https://example.com/login', payload,params);
}