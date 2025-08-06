import {instance} from '../axios/axiosConfig';

const subscriptionApi = {
  getSubscriptionPlans: () => {
    return instance.get('users-service/v1/subscriptionplan/search?order=desc');
  },
};
export default subscriptionApi;
