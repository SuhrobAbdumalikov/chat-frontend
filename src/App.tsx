import { useEffect, useState } from "react";
import { socket } from "./socket";

const App = () => {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [events, setEvents] = useState<string[]>([]);

  useEffect(() => {}, []);

  return <div>hello world</div>;
};

export default App;
