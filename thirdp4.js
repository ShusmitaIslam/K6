import http from 'k6/http';

export default function(){
    const user = JSON.stringify({
        "username" : "testuser",
        "password" : "testpass",
    });
    const params = {
        headers: {'Content-Type' : 'application/json'},
    };
    http.post('https://test.k6.io/login',user, params);
}