import http from 'k6/http';
import {check} from 'k6';

export default function(){
    const res = http.get('https://test.k6.io');

    check(res, {
        'status is 200': (r)=> r.status === 200,
        'Welcome is present or not': (r)=> r.body.includes("Welcome"),
    })
}