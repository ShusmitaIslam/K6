import http from 'k6/http';

export const options = {
    scenarios:{
        first_scenarios: {
            executor: 'constant-vus',
            vus: 5,
            duration: '20s',
        },
        second_scenarios: {
            executor: 'constant-vus',
            vus: 10,
            duration: '10s',
        },
    },
} ;
export default function(){
    http.get('https://test.k6.io');
}