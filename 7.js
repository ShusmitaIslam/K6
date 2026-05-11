import http from 'k6/http';
import {check} from 'k6';

export default function(){
    const res = http.get('https://test.k6.io');

    check(res, {
        'status is 200' : (r) => r.status === 200,
        'response time < 500ms' : (r) => r.timings.duration < 500,
        'response contains text' : (r) => r.body.includes('Welcome'),

    });
}