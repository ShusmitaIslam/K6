import http from 'k6/http';
import {check, sleep, group} from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
    vus: 5,
    duration: '20s',

    thresholds: {
        http_req_duration: ['p(95)<1000'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function(){
    group('User Journey',function(){
        //HOMEPAGE
        const homeRes = http.get('https://dummyjson.com');
        check(homeRes, {
            'Homepage status is 200': (r)=>r.status === 200,
        });
        sleep(1);

        //GET PRODUCTS
        const productRes = http.get('https://dummyjson.com/products');
        check(productRes, {
            'Products fetched successfully': (r)=>r.status === 200,
            'Products response time<1000ms': (r)=>r.timings.duration < 1000,  
        });

        sleep(1);

        //GET SINGLE PRODUCT
        const productSingleRes = http.get('https://dummyjson.com/products/1');
        check(productSingleRes,{
            'status is 200': (r)=> r.status === 200,
        });

        sleep(1);

        //ADD TO CART
        const cartPayload = JSON.stringify({
            userId: 1,
            products: [
                {
                    id: 1,
                    quantity: 2,
                }
            ],
        });

        const cartParams = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const cartRes = http.post('https://dummyjson.com/carts/add', cartPayload, cartParams);
        check(cartRes,{
            'product added to cart': (r)=> r.status === 200 || r.status === 201,
        });

        sleep(1);

        //CHECKOUT
        const checkoutPayload = JSON.stringify({
            title: 'Checkout Completed',
            userId: 1,
        });

        const checkoutRes = http.post('https://dummyjson.com/posts/add', checkoutPayload, cartParams);

        check(checkoutRes, {
            'checkout successful': (r) => r.status === 200 || r.status === 201,
        });

        sleep(1);
    });
}

export function handleSummary(data){
        return {
            "report.html": htmlReport(data),
        };
}