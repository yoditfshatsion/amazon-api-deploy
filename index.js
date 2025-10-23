// const { setGlobalOptions } = require("firebase-functions");
// // const { onRequest } = require("firebase-functions/https");
// const logger = require("firebase-functions/logger");

// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// const stripe = require("stripe")(process.env.STRIPE_KEY);

// const app = express();

// app.use(cors({ origin: true }));
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.status(200).json({
//     message: "success !",
//   });
// });

// app.post("/payment/create", async (req, res) => {


//   // const total = parseInt(req.query.total) * 100;
  
//   const { total } = req.body; // read total from request body
//   const amount = parseInt(total) * 100;


//   if (total > 0) {
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: total,
//       currency: "usd",
//     });
//     // console.log(paymentIntent)
//     res.status(201).json({
//       clientSecret: paymentIntent.client_secret,
//     });
//   } else {
//     res.status(403).json({
//       message: "total must be greater than 0",
//     });
//   }
// });




// app.listen(5000, (err) => {
//     if (err) throw err
//     console.log("Amazon Server Running on PORT : 5000, https//localhost:5000")
// })

























// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// const stripe = require("stripe")(process.env.STRIPE_KEY);

// const app = express();

// app.use(cors({ origin: true }));
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.status(200).json({ message: "success !" });
// });

// app.post("/payment/create", async (req, res) => {
//   try {
//     const { total } = req.body; // total in USD
//     if (!total || total <= 0) {
//       return res.status(400).json({ message: "total must be greater than 0" });
//     }

//     const amount = Math.round(total * 100); // convert USD to cents

//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: amount,
//       currency: "usd",
//     });

//     res.status(201).json({ clientSecret: paymentIntent.client_secret });
//   } catch (err) {
//     console.log(err);
//     res
//       .status(500)
//       .json({ message: "Internal Server Error", error: err.message });
//   }
// });


// const functions = require("firebase-functions");
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// exports.createPaymentIntent = functions.https.onCall(async (data, context) => {
//   try {
//     const { total } = data;
//     if (!total) throw new Error("Total amount missing");

//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: total,
//       currency: "usd",
//     });

//     return { clientSecret: paymentIntent.client_secret };
//   } catch (err) {
//     console.error("Error in createPaymentIntent:", err); // ← important
//     throw new functions.https.HttpsError("internal", err.message);
//   }
// });



// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });






// eklas code





// import express from "express";
// import cors from "cors";
// import Stripe from "stripe";
// import dotenv from "dotenv";

// // Load environment variables
// dotenv.config();

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// const app = express();

// // Middleware
// app.use(cors({ origin: true }));
// app.use(express.json());

// // Test route
// app.get("/", (req, res) => {
//   res.send("💻 Amazon API Backend is running!");
// });

// // Payment creation route
// app.post("/payment/create", async (req, res) => {
//   try {
//     const total = Math.round(Number(req.query.total));
//     console.log("💰 Payment request received for:", total);

//     if (!total || isNaN(total)) {
//       return res.status(400).send({ error: "Invalid total amount" });
//     }

//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: total,
//       currency: "usd",
//     });

//     res.status(201).send({
//       clientSecret: paymentIntent.client_secret,
//     });
//   } catch (err) {
//     console.error("❌ Stripe error:", err.message);
//     res.status(500).send({ error: err.message });
//   }
// });

// // Use PORT from .env or default to 5000
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });

// export const api = onRequest(app);



// import express from "express";
// import cors from "cors";
// import Stripe from "stripe";
// import dotenv from "dotenv";
// import { onRequest } from "firebase-functions/https";

// dotenv.config();

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
// const app = express();

// app.use(cors({ origin: true }));
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("💻 Amazon API Backend is running!");
// });

// app.post("/payment/create", async (req, res) => {
//   const total = Math.round(Number(req.query.total));
//   if (!total || isNaN(total))
//     return res.status(400).send({ error: "Invalid total" });

//   const paymentIntent = await stripe.paymentIntents.create({
//     amount: total,
//     currency: "usd",
//   });

//   res.status(201).send({ clientSecret: paymentIntent.client_secret });
// });

// // Only for local testing
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`🚀 Server running at http://localhost:${PORT}`)
// );


// exports.api = onRequest(app);











import express from "express";
import cors from "cors";
import Stripe from "stripe";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("💻 Amazon API Backend is running!");
});

// Payment creation route
app.post("/payment/create", async (req, res) => {
  try {
    const total = Math.round(Number(req.query.total));
    console.log("💰 Payment request received for:", total);

    if (!total || isNaN(total)) {
      return res.status(400).send({ error: "Invalid total amount" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    res.status(201).send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error("❌ Stripe error:", err.message);
    res.status(500).send({ error: err.message });
  }
});

// Use PORT from .env or default to 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});