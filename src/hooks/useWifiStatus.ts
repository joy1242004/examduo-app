import { useEffect, useRef, useState } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

export interface WifiEvent {
  connected: boolean;
  /** Changes on every event so the same message can be shown twice in a row. */
  key: number;
}

const isWifiConnected = (s: NetInfoState) =>
  s.type === 'wifi' && s.isConnected === true;

/**
 * Emits an event whenever Wi-Fi goes from connected -> not connected or back.
 * The initial state is recorded silently so no pop-up appears on launch.
 */
export function useWifiStatus(): WifiEvent | null {
  const [event, setEvent] = useState<WifiEvent | null>(null);
  const previous = useRef<boolean | null>(null);
  const counter = useRef(0);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = isWifiConnected(state);
      if (previous.current !== null && previous.current !== connected) {
        counter.current += 1;
        setEvent({ connected, key: counter.current });
      }
      previous.current = connected;
    });
    return unsubscribe;
  }, []);

  return event;
}
