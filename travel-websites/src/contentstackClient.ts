import Contentstack from "contentstack";
E:\Coding\MERN_Project\travel-website\travel-websites\.env.local
const stack = Contentstack.Stack({
  api_key: CONTENTSTACK_API_KEY,       // from Contentstack
  delivery_token: CONTENTSTACK_DELIVERY_TOKEN // from Contentstack
  environment: "deCONTENTSTACK_REGIONt",    // your environment
});

export default stack;
