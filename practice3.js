import http from 'k6/http';
import {sleep} from 'k6';
export const options = {
    vus : 5,
    duration : '5s',
}
export default function(){
    http.get('https://test.k6.io');
    http.get('https://test.k6.io/contacts.php');
    http.get('https://test.k6.io/about.php');
    
    sleep(1);
}