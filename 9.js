import http from 'k6/http';

export default function(){
    http.get('https://api.example.com/data',{
        headers: {
            Authorization : 'Barear token_here'
        },
    });
}
//secured API test