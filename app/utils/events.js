function processEvent(e, type = '') {
  const {event, data} = e;
  switch (event) {
    case 'user-register':
      console.info('I have received the event in the background', event, data);
      return;
    default:
      return;
  }
}

export default processEvent;
