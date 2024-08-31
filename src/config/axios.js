// config/middleware/axios.js
import axios from "axios";

export default () => {
  const instance = axios.create({
    baseURL: `${import.meta.env.VITE_STRAPI_BASE_URL}/api`, // Replace with your API base URL
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_STRAPI_APY_KEY}`,
    },
  });

  // Add a request interceptor
  instance.interceptors.request.use(
    function (config) {
      // Do something before request is sent
      return config;
    },
    function (error) {
      // Do something with request error
      return Promise.reject(error);
    }
  );

  // Add a response interceptor
  instance.interceptors.response.use(
    function (response) {
      // Do something with response data
      return response;
    },
    function (error) {
      // Do something with response error
      return Promise.reject(error);
    }
  );

  // Optionally, you can return the instance if you need to use it elsewhere
  return instance;
};
