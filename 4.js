import http from 'k6/http';

export const options = {
    stages: [
        { duration : '5s', target : 10 },
        { duration : '5s', target : 50 },
        { duration : '5s', target : 100 },
    ],
};

export default function(){
    http.get('https://test.k6.io');
}

//কত user এ crash করে