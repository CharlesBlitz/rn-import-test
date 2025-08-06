export const firebaseErrorHandler = (error, errorsObject) => {
  switch (error) {
    case 'auth/wrong-password':
      errorsObject.password = 'The password is invalid';
      break;
    case 'auth/invalid-email':
      errorsObject.email = 'The email address is not formatted correctly.';
      break;
    case 'auth/user-not-found':
      errorsObject.email = "User doesn't exist.";
      break;
    case 'auth/too-many-requests':
      errorsObject.email =
        'You sent too many requests. Please try again later.';
      break;
    default:
      break;
  }
};

export const addAlphaToColor = (hex, alpha) => {
  hex = hex.replace('#', '');

  if (hex.length === 3) {
    hex = hex
      .split('')
      .map(c => c + c)
      .join('');
  }
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const removeProtocolAndWWW = url => {
  return url.replace(/^(https?:\/\/)?(www\.)?/, '');
};


export const getUsernameFromEmail = (email) => {
  return email.substring(0, email.indexOf('@'));
}
