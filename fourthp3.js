import http from 'k6/http';
import {Trend} from 'k6/metrics';

const my_trend = new Trend('my_response_time');

export default function(){
    
    const res = http.get('https://test.k6.io');
    my_trend.add(res.timings.duration);
    
}