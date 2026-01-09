import React, { useEffect, useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import RazorpayCheckout from 'react-native-razorpay';
import { useCreatePaymentMutation, useVerifyPaymentMutation } from '@/store/api/paymentApi';
import { useGetOrderByIdQuery } from '@/store/api/orderApi';
import { Loading, Card, Button } from '@/components/ui';
import { formatCurrency } from '@/utils';

export default function PaymentScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams();
  const { data: order } = useGetOrderByIdQuery(orderId as string);
  const [createPayment] = useCreatePaymentMutation();
  const [verifyPayment] = useVerifyPaymentMutation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!order) return;

    setIsProcessing(true);
    try {
      // Create payment order
      const paymentOrder = await createPayment({
        orderId: order.id,
        amount: order.totalAmount,
        type: 'ADVANCE',
        currency: 'INR',
      }).unwrap();

      // Razorpay checkout
      const options = {
        description: `Payment for ${order.eventName}`,
        image: 'https://your-logo-url.com/logo.png',
        currency: 'INR',
        key: 'YOUR_RAZORPAY_KEY', // Replace with your Razorpay key
        amount: order.totalAmount * 100, // Amount in paise
        name: 'Bidzaro',
        order_id: paymentOrder.razorpayOrderId,
        prefill: {
          email: order.userEmail,
          contact: order.userPhone,
          name: order.userName,
        },
        theme: { color: '#FF8C42' },
      };

      RazorpayCheckout.open(options)
        .then(async (data: any) => {
          // Payment successful, verify it
          try {
            await verifyPayment({
              paymentId: paymentOrder.id || paymentOrder.paymentId,
              data: {
                razorpayPaymentId: data.razorpay_payment_id,
                razorpayOrderId: data.razorpay_order_id,
                razorpaySignature: data.razorpay_signature,
              },
            }).unwrap();

            router.replace(`/payments/success?orderId=${orderId}`);
          } catch (error) {
            router.replace(`/payments/failure?orderId=${orderId}`);
          }
        })
        .catch((error: any) => {
          Alert.alert('Payment Failed', error.description || 'Payment was cancelled');
          setIsProcessing(false);
        });
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.data?.error?.message || 'Failed to initiate payment'
      );
      setIsProcessing(false);
    }
  };

  if (!order) {
    return <Loading fullScreen text="Loading order details..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-4 py-4">
        <Text className="text-2xl font-bold text-gray-900 mb-6">Payment</Text>

        {/* Order Summary */}
        <Card variant="outlined" className="mb-6">
          <View className="p-4">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Order Summary</Text>
            
            <View className="mb-2">
              <Text className="text-sm text-gray-600">{order.eventName}</Text>
              <Text className="text-xs text-gray-500">Order #{order.orderNumber}</Text>
            </View>

            <View className="border-t border-gray-200 my-3" />

            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-600">Item Total</Text>
                <Text className="text-sm text-gray-900">
                  {formatCurrency(order.itemTotal || 0)}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-600">Service Charges</Text>
                <Text className="text-sm text-gray-900">
                  {formatCurrency(order.serviceCharges || 0)}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-600">Taxes</Text>
                <Text className="text-sm text-gray-900">
                  {formatCurrency(order.taxes || 0)}
                </Text>
              </View>
              {(order.discount ?? 0) > 0 && (
                <View className="flex-row justify-between">
                  <Text className="text-sm text-green-600">Discount</Text>
                  <Text className="text-sm text-green-600">
                    -{formatCurrency(order.discount || 0)}
                  </Text>
                </View>
              )}
              <View className="border-t border-gray-200 pt-2">
                <View className="flex-row justify-between">
                  <Text className="text-lg font-bold text-gray-900">Total Amount</Text>
                  <Text className="text-lg font-bold text-primary">
                    {formatCurrency(order.totalAmount)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Card>

        {/* Payment Info */}
        <Card variant="outlined" className="mb-6">
          <View className="p-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-2xl mr-2">🔒</Text>
              <Text className="text-sm font-medium text-gray-900">Secure Payment</Text>
            </View>
            <Text className="text-xs text-gray-600">
              Your payment is secured with 256-bit encryption
            </Text>
          </View>
        </Card>

        <View className="flex-1" />

        <Button
          title={`Pay ${formatCurrency(order.totalAmount)}`}
          onPress={handlePayment}
          isLoading={isProcessing}
          fullWidth
          className="mb-4"
        />
      </View>
    </SafeAreaView>
  );
}
