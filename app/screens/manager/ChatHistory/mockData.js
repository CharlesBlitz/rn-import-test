import images from '../../../config/images';

const getFormattedDate = date => {
  const day = String(date.getDate()).padStart(2, '0'); // Получаем день
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Получаем месяц (0-11, поэтому добавляем 1)
  const year = String(date.getFullYear()).slice(-2); // Получаем последние две цифры года

  const hours = String(date.getHours()).padStart(2, '0'); // Получаем часы
  const minutes = String(date.getMinutes()).padStart(2, '0'); // Получаем минуты

  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

export const mockData = [
  {
    id: 1,
    name: 'Barbara Wings',
    avatar: images.dialogAvatar, // Можете указать путь к аватару
    time: getFormattedDate(new Date()),
    title: 'Figma Ui Kit template',
    message: 'Hey Bobby, Could you free now? Can you create and re...',
    // backgroundColor: '#6EE7B7', // Цвет фона карточки
  },
  {
    id: 2,
    name: 'Nick Pobakas',
    avatar: images.dialogAvatar, // Можете указать путь к аватару
    time: getFormattedDate(new Date()),
    title: 'Figma Ui Kit template',
    message: 'Hey Bobby, Could you free now? Can you create and re...',
    // backgroundColor: '#000000', // Черный цвет фона карточки
  },
  {
    id: 3,
    name: 'Alberto Esconare',
    avatar: images.dialogAvatar, // Можете указать путь к аватару
    time: getFormattedDate(new Date()),
    title: 'Figma Ui Kit template',
    message: 'Hey Bobby, Could you free now? Can you create and re...',
    // backgroundColor: '#000000', // Черный цвет фона карточки
  },
  {
    id: 4,
    name: 'Victor Banson',
    avatar: images.dialogAvatar, // Можете указать путь к аватару
    time: getFormattedDate(new Date()),
    title: 'Figma Ui Kit template',
    message: 'Hey Bobby, Could you free now? Can you create and re...',
    // backgroundColor: '#000000', // Черный цвет фона карточки
  },
];
