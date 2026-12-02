import assert from "node:assert/strict";
import crypto from "node:crypto";

function verifyRazorpaySignature({ orderId, paymentId, signature, secret }) {
  if (!secret || !orderId || !paymentId || !signature) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

const secret = "test_rzp_secret_123";
const orderId = "order_ABC123";
const paymentId = "pay_XYZ789";
const validSig = crypto
  .createHmac("sha256", secret)
  .update(`${orderId}|${paymentId}`)
  .digest("hex");

assert.equal(
  verifyRazorpaySignature({ orderId, paymentId, signature: validSig, secret }),
  true,
  "Valid Razorpay signature should pass"
);

assert.equal(
  verifyRazorpaySignature({
    orderId,
    paymentId,
    signature: "0".repeat(validSig.length),
    secret,
  }),
  false,
  "Tampered Razorpay signature should fail"
);

console.log("All Razorpay signature verification tests passed!");
