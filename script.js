function buynow() {
  // alert("fd");

  var qty = 2;
  var r = new XMLHttpRequest();

  r.onreadystatechange = function () {
    if (r.readyState == 4 && r.status == 200) {
      var t = r.responseText;

    //   alert(t);
      var abj = JSON.parse(t);
    //   alert(abj["id"]);

      //paste payhere  json code
      // Payment completed. It can be a successful failure.
      payhere.onCompleted = function onCompleted(orderId) {
        console.log("Payment completed. OrderID:" + orderId);
        // Note: validate the payment and show success or failure page to the customer
      };

      // Payment window closed
      payhere.onDismissed = function onDismissed() {
        // Note: Prompt user to pay again or show an error page
        console.log("Payment dismissed");
      };

      // Error occurred
      payhere.onError = function onError(error) {
        // Note: show an error page
        console.log("Error:" + error);
      };

      // Put the payment variables here
      var payment = {
        sandbox: true,
        merchant_id: "1227167", // Replace your Merchant ID
        return_url: "http://localhost/payment/index.php", // Important
        cancel_url: undefined, // Important
        notify_url: "http://sample.com/notify",
        order_id: abj["id"],
        items: abj["item"],
        amount: abj["amount"],
        currency: "LKR",
        hash: abj["hash"], // *Replace with generated hash retrieved from backend
        first_name: abj["fname"],
        last_name: abj["lname"],
        email: abj["email"],
        phone: abj["mobile"],
        address: abj["address"],
        city: abj["city"],
        country: "Sri Lanka",
        delivery_address: "No. 46, Galle road, Kalutara South",
        delivery_city: "Kalutara",
        delivery_country: "Sri Lanka",
        custom_1: "",
        custom_2: "",
      };

      // Show the payhere.js popup, when "PayHere Pay" is clicked
      document.getElementById("payhere-payment").onclick = function (e) {
        payhere.startPayment(payment);
      };
    }
  };

  r.open("GET", "paymentprocess.php?q=" + qty, true);
  r.send();
 }
