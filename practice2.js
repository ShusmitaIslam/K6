import http from 'k6/http';
export const options = {
    vus : 5,
    duration : '5s',
}
export default function(){
    const payload = JSON.stringify({
        username : 'test',
        password : '1234',
    });
    http.post('https://example.com/login',payload,{
        headers: {'Content-Type': 'application/json'},
    });
}