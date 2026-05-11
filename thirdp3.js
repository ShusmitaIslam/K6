import http from 'k6/http';
import {check} from 'k6';

export default function(){
    const res = http.get('https://test.k6.io');

    check(res,{
        'response time under 500ms': (r)=> r.timings.duration<500,
    });

    console.log(`Response time: ${res.timings.duration}ms`);
}