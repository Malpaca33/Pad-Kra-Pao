export function createBus() {
  const listeners = Object.create(null);
  return {
    on(event, fn) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(fn);
      return function off() {
        const arr = listeners[event];
        if (!arr) return;
        const idx = arr.indexOf(fn);
        if (idx >= 0) arr.splice(idx, 1);
      };
    },
    emit(event, payload) {
      const arr = listeners[event];
      if (!arr || !arr.length) return;
      for (let i = 0; i < arr.length; i++) {
        arr[i](payload);
      }
    }
  };
}
