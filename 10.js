import http from 'k6/http';

export default function(){
    http.get('https://api.example.com/create', JSON.stringify({
        name : 'Shusmita',
        age : 28
    }),{
        headers: {'Content-Type' : 'application/json'},
    });
}