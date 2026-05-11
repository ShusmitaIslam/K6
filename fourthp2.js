import http from 'k6/http';
import {group} from 'k6';

export default function(){
    group('Home Page Flow', function(){
        http.get('https://test.k6.io');
    });

    sleep(1);
    
    group('Contacts Page Flow', function(){
        http.get('https://test.k6.io/contacts.php');
    });
}