require('dotenv').config();
const Razorpay = require('razorpay');

const testRazorpay = async () => {
  try {
    console.log("Key ID:", process.env.RAZORPAY_KEY_ID ? "Set" : "Not Set");
    console.log("Key Secret:", process.env.RAZORPAY_KEY_SECRET ? "Set" : "Not Set");
    
    if (!process.env.RAZORPAY_KEY_ID) {
      console.log("No keys found in .env");
      return;
    }

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    console.log("Attempting to create a plan...");
    const plan = await instance.plans.create({
      period: "weekly",
      interval: 1,
      item: {
        name: `GigShield Test Plan`,
        amount: 12900,
        currency: "INR",
        description: `Test coverage`
      }
    });

    console.log("Plan created successfully:", plan.id);
    
    console.log("Attempting to create subscription...");
    const subscription = await instance.subscriptions.create({
      plan_id: plan.id,
      total_count: 52,
      customer_notify: 1,
    });
    
    console.log("Subscription created successfully:", subscription.id);
  } catch (error) {
    console.error("Razorpay Error:", JSON.stringify(error, null, 2));
  }
};

testRazorpay();
