import Contentstack from "contentstack";

const stack = Contentstack.Stack({
  api_key: "YOUR_API_KEY",             // Stack Settings → API Keys
  delivery_token: "YOUR_DELIVERY_TOKEN", // Stack Settings → Tokens
  environment: "development",          // or your chosen environment
});

export default stack;
