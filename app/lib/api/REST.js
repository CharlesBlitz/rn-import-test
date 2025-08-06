/**
 * Determine if a fetch response is considered an error.
 * @param {Response} [response={}] - https://developer.mozilla.org/en-US/docs/Web/API/Response
 * @returns {boolean}
 */
function isError(response = {}) {
  return response.status > 399;
}
/**
 * Normalize a throwable error.
 * @param {Response} [response={}] - https://developer.mozilla.org/en-US/docs/Web/API/Response
 * @returns {Promise<Error>}
 */
async function error(response = {}) {
  const content_type = response.headers.get('content-type');
  let message = '';
  if (content_type.startsWith('application/json')) {
    const json = await response.json();
    message = JSON.stringify(json);
  } else {
    const text = await response.text();
    message = text || response?.statusText || '';
  }
  const e = Error(message);
  e.code = response.status;
  return e;
}
class REST {
  constructor(endpoint = '/') {
    this.endpoint = endpoint.startsWith('http')
      ? endpoint
      : `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`;
    this.token = undefined;
    this.cfg = {
      // fetch() config
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'follow',
      method: 'GET',
      headers: {},
    };
  }
  addHeaders(headers = {}) {
    Object.assign(this.cfg.headers, headers);
    return this;
  }
  setHeader(key = '', value = '') {
    this.cfg.headers[key] = value;
    return this;
  }
  setMethod(method = 'GET') {
    this.cfg.method = method;
    return this;
  }
  setQuery(data = {}) {
    const p = new URLSearchParams(data);
    const params = p.toString();
    this.endpoint = `${this.endpoint}?${params}`;
    return this;
  }
  send(body = {}) {
    if (Object.keys(body).length) {
      body = JSON.stringify(body);
      this.cfg.body = body;
      this.addHeaders({
        'Content-Type': 'application/json',
        'Content-Length': body.length,
      });
    }
    return (async () => {
      const response = await fetch(this.endpoint, this.cfg);
      if (isError(response)) {
        throw await error(response);
      } else {
        return response;
      }
    })();
  }
  auth(token = undefined) {
    if (token) {
      this.token = token;
      this.setHeader('Authorization', `Bearer ${token}`);
    }
    return this;
  }
  get(data = {}) {
    if (Object.keys(data).length) {
      this.setQuery(data);
    }
    return this.setMethod('GET').send();
  }
  post(body = {}) {
    return this.setMethod('POST').send(body);
  }
  put(body = {}) {
    return this.setMethod('PUT').send(body);
  }
  delete(body = {}) {
    return this.setMethod('DELETE').send(body);
  }
} // REST
export {isError, error};
export default REST;
