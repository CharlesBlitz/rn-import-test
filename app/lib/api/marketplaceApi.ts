import {instance} from '../axios/axiosConfig';
import {
  AddToolToCloneBodyType,
  MarketplaceByIdBodyType,
  MarketPlaceToolsParamsType,
} from '../types/marketplaceTypes';

export const marketplaceApi = {
  fetchMarketplace(params: MarketPlaceToolsParamsType) {
    const {page, page_size, search} = params;

    let url = `users-service/v1/network/search?page=${page}&page_size=${page_size}`;
    if (search) {
      url += `&search=${search}`;
    }

    return instance.get(url);
  },
  getToolDetailsById(id: string) {
    return instance.get(`users-service/v1/network/info/${id}`);
  },
  addToolToClone(body: AddToolToCloneBodyType) {
    return instance.post('/marketplace/tools/add_tool/', body);
  },
  fetchInstalledTools() {
    return instance.get('/marketplace/tools/installed-ids/');
  },
  fetchMarketplaceByIdData(body: MarketplaceByIdBodyType) {
    return instance.get(`/marketplace/tools/${body.id}/`);
  },
  removeToolFromClone(body: AddToolToCloneBodyType) {
    return instance.post('/marketplace/tools/uninstall_tool/', body);
  },
};
