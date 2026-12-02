// "use client"

// import { useEffect } from "react";


// export default function KhaltiButton() {
//     useEffect(() => {
//         if (!window.KhaltiCheckout) return;

//         window.checkout = new window.KhaltiCheckout({
//             publicKey: "test_public_key_xxxxxxxx",
//             productIdentity: "ORDER_12345",
//             productName: "Test Product",
//             productUrl: "http://localhost:3000",
//             eventHandler: {
//                 onSuccess(payload) {
//                     console.log("Payment Success:", payload);
//                     // payload.token & payload.amount available here
//                 },
//                 onError(error) {
//                     console.log("Payment Error:", error);
//                 },
//                 onClose() {
//                     console.log("Khalti widget closed");
//                 },
//             },
//             paymentPreference: [
//                 "KHALTI",
//                 "EBANKING",
//                 "MOBILE_BANKING",
//                 "CONNECT_IPS",
//                 "SCT",
//             ],
//         });
//     }, []);

//     const payWithKhalti = () => {
//         window.checkout.show({ amount: 1000 }); // amount in paisa (Rs 10)
//     };

//     return (
//         <button
//             className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
//             onClick={payWithKhalti}>
//             Pay with Khalti
//         </button>
//     );
// }
