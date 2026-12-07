// Adjust the webSocket protocol to what is being used for HTTP
const _protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
const _socket = new WebSocket(`${_protocol}://${window.location.host}/api/ws`);

const _onmessageCallbacks = new Set();
const _onconnectedCallbacks = new Set();

// Display that we have opened the webSocket
_socket.onopen = () => {
  console.log('connected');
  _onconnectedCallbacks.forEach((cb) => cb(true));
};

// Display messages we receive from our friends
_socket.onmessage = async (event) => {
  const text = typeof event.data === 'string' ? event.data : await event.data.text();
  const msg = JSON.parse(text);

  _onmessageCallbacks.forEach((cb) => cb(msg));
};

_socket.onclose = () => {
  console.log('disconnected');
  _onconnectedCallbacks.forEach((cb) => cb(false));
};

function sendMessage(msg) {
  if (_socket.readyState !== WebSocket.OPEN) {
    throw new Error('Not connected. Please refresh the page and try again.');
  }
  const data = JSON.stringify(msg);
  _socket.send(data);
}

export default {
  sendMessage,
  onmessage(callback) {
    _onmessageCallbacks.add(callback);
    return () => _onmessageCallbacks.delete(callback);
  },
  onconnected(callback) {
    _onconnectedCallbacks.add(callback);
    callback(_socket.readyState === WebSocket.OPEN);
    return () => _onconnectedCallbacks.delete(callback);
  },
};
