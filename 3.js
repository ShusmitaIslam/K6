import http from 'k6/http';
export const options = {
    vus : 2,
    duration : '4s',
};
export default function(){
    http.get('https://test.k6.io');
}