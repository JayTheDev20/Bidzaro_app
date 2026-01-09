declare module 'react-native-razorpay' {
  interface RazorpayOptions {
    key: string;
    amount: number;
    name: string;
    description?: string;
    image?: string;
    currency?: string;
    prefill?: {
      email?: string;
      contact?: string;
      name?: string;
    };
    theme?: {
      color?: string;
    };
  }

  interface RazorpayResponse {
    razorpay_payment_id: string;
    razorpay_order_id?: string;
    razorpay_signature?: string;
  }

  interface RazorpayCheckout {
    open: (options: RazorpayOptions) => Promise<RazorpayResponse>;
  }

  const RazorpayCheckout: RazorpayCheckout;
  export default RazorpayCheckout;
}
