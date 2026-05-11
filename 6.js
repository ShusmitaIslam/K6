import http from 'k6/http';

const users = [
    { username : 'user1', password : 'pass1' },
    { username : 'user2', password : 'pass2' },
];

export default function(){
    const user = users[Math.floor(Math.random() * users.length)];
    http.post('https://example.com/login', user);
}
//real-world simulation