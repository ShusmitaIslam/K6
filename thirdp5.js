import http from 'k6/http';

export const options = {
    vus : 10,
    duration : '30s',
    thresholds : {
        http_req_duration : ['p(95)< 1000'],
    },
}
const users = [
        { username: "user1", password: "pass1" },
        { username: "user2", password: "pass2" },
        { username: "user3", password: "pass3" },
    ];

export default function(){
    const user = users[Math.floor(Math.random * users.length)];

    const payload = JSON.stringify(users);

    const params = {
        headers: { 'Content-Type' : 'application/json' },
    };

    http.post('https://test.k6.io/login', payload, params);
}