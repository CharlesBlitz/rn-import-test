export type MarketPlaceToolsParamsType = {
  page?: number;
  page_size?: number;
  tags?: string;
  search?: string;
};
export type MarketPlaceToolsThunkType = {
  data: MarketPlaceToolsParamsType;
  callback?: () => void;
};
export type MarketPlaceToolsDataType = {
  params: MarketPlaceToolsParamsType;
};
export type MarketplaceProductItemIdType = string;

export type AddToolToCloneBodyType = {
  tool_id: MarketplaceProductItemIdType;
};

export type AddToolToCloneThunkBodyType = {
  tool_id: MarketplaceProductItemIdType;
  callback?: () => void;
};

export type AddToolToCloneThunkType = {
  tool_id: MarketplaceProductItemIdType;
  callback?: () => void;
};
export type MarketplaceByIdBodyType = {
  id: MarketplaceProductItemIdType;
  callback?: () => void;
};
