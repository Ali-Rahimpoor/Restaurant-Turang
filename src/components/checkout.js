import { checkout_price, submit_checkout, state } from "../common.js";

export const renderCheckout = () => {
    const cartFoods = state.cartFoods;
    let prices = [];

    if (cartFoods && cartFoods.length > 0) {
        prices = cartFoods.map(item => item.off_price * item.count);
        const totalPrice = prices.reduce((sum, price) => sum + price, 0);

        
        const formattedTotalPrice = totalPrice.toLocaleString('fa-IR', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });

        checkout_price.innerHTML = formattedTotalPrice+",000";
        submit_checkout.classList.remove('no');
    } else {
        checkout_price.innerHTML = '0';
        submit_checkout.classList.add('no');
    }
};
