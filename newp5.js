import http from 'k6/http';
import { check } from 'k6';

export const options = {
    vus: 5,
    duration: '5s',
};

export default function () {
    const homeRes = http.get('https://test.k6.io');
    const contactRes = http.get('https://test.k6.io/contacts.php');

    check(homeRes, {
        'home page loaded': (r) => r.status === 200,
    });

    check(contactRes, {
        'contacts page loaded': (r) => r.status === 200,
    });
}