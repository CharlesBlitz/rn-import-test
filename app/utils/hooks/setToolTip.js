import {storeDataStorage} from '../functions';
export const setterToolTip = (secondToolTip, name, check, callback) => {
  storeDataStorage(name, true).then(async () => {
    callback({first: false, second: check});
  });
};
