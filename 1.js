import http from 'k6/http';

export default function(){
    http.get('https://test.k6.io');
}
//API up ache kina & Response asche kina