import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import database from '@react-native-firebase/database'; // Импортируем модуль для работы с Firebase Realtime Database
import processEvent from '../utils/events';

function setUpListeners(user, setEvent) {
  const user_id = user.id || user.uid;
  const path_queue = `/users/${user_id}/_queue`;
  const path_stream = `/users/${user_id}/_stream`;

  const queueRef = database().ref(path_queue);
  const streamRef = database().ref(path_stream);

  const onEvent = (type) => (snapshot) => {
    // Обработка события
  };

  const onValue = onEvent('value');
  const onChildAdded = onEvent('child_added');
  queueRef.on('value', onValue);
  streamRef.on('child_added', onChildAdded);

  console.info('Listening for events:', path_queue, path_stream);

  // Возвращаем слушателей, чтобы можно было их отключить
  return [queueRef, streamRef];
}

const EventContext = createContext(); // Создаем контекст здесь

function EventsProvider({ children }) {
  const [event, setEvent] = useState([null, null]);
  const [, user] = useAuth();

  useEffect(() => {
    let listeners = []; // Хранение слушателей

    if (user) {
      // Устанавливаем слушатели
      const [queueListener, streamListener] = setUpListeners(user, setEvent);
      listeners.push(queueListener, streamListener);
    } else {
      // Если пользователь разлогинен, отключаем все слушатели
      listeners.forEach(listener => listener.off());
      listeners = [];
    }

    return () => {
      // Отключаем все слушатели при размонтировании компонента
      listeners.forEach(listener => listener.off());
    };
  }, [user]);

  return (
    <EventContext.Provider value={event}>{children}</EventContext.Provider>
  ); // Используем созданный контекст здесь
}


function useEvent() {
  return useContext(EventContext); // Используем созданный контекст здесь
}

export { useEvent };
export default EventsProvider;
