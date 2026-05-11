import http from 'k6/http';

export default function(){
    http.post('https://example.com/login',{
        username: 'test',
        password: '1234'
    });
}
//Login system কত user handle করতে পারে