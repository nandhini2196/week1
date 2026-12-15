type PaymentMethod="UPI"|"CreditCard"|"PayPal"

function makePayment(payment:PaymentMethod){

if(payment==="UPI"){

    console.log('This is UPI payment method');
    
} else if(payment==="CreditCard"){

    console.log('This is CreditCard payment method');

} else if(payment==="PayPal"){

    console.log('This is PayPal payment method');

} else{

    console.log('invalid payment method kindly give as on "UPI", "CreditCard", or "PayPal"');

}


}
makePayment("CreditCard")
