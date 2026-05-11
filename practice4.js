import http from 'k6/http';
export const options = {
    stages = [
        { duration : '5s', target : 5 },
        { duration : '5s', target : 10 },
        { duration : '5s', target : 0 },
    ],
};
export default function(){
    http.get('https://test.k6.io');
}