export const KEY_PRESS = "KEY_PRESS";

export const keyPress = (key) => ({
  type: KEY_PRESS,
  payload: { key },
});
