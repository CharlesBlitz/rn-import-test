import {instance} from '../axios/axiosConfig';

const botsApi = {
  getClones() {
    return instance.get('/bots/clones/');
  },
};

export default botsApi;
