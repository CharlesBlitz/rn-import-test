import { instanceFile } from '../axios/axiosConfig';


const filesApi = {
  createUserAvatar: (data: FormData) => {
    return instanceFile.post('users-service/v1/image/', data);
  },
};

export default filesApi;
