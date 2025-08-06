import {instance} from '../axios/axiosConfig';

const authApi = {
  getUserByFirebaseId: firebaseId => {
    return instance.get(`users-service/v1/users/${firebaseId}`);
  },
  getUserInfo: userId => {
    return instance.get(`users-service/v1/users/info/${userId}`);
  },
  creteNewUser: data => {
    return instance.post('users-service/v1/users/', data);
  },
  editUser: params => {
    return instance.patch(
      `users-service/v1/users/${params.userid}`,
      params.data,
    );
  },
  addSubscriptionToUser: data => {
    return instance.post(
      'users-service/v1/usersubscription/add-subscription',
      data,
    );
  },
};

export default authApi;
