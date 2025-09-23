import Contentstack from "contentstack";

const stack = Contentstack.Stack({
  api_key: "YOUR_API_KEY",       // from Contentstack
  delivery_token: "YOUR_DELIVERY_TOKEN", // from Contentstack
  environment: "development",    // your environment
});

export default stack;
