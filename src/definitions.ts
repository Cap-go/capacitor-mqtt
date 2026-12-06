import type { PluginListenerHandle } from '@capacitor/core';

// Define type for the "onConnectionLost" event listener
export type onConnectionLostListener = (x: { connectionStatus: string; reasonCode: number; message: string }) => void;

// Define type for the "onConnectComplete" event listener
export type onConnectCompleteListener = (x: { reconnected: boolean; serverURI: string }) => void;

// Define type for the "onMessageArrived" event listener
export type onMessageArrivedListener = (x: { topic: string; message: string }) => void;

// Define the interface for the MqttBridgePlugin
export interface MqttBridgePlugin {
  // Method to connect to an MQTT broker
  connect(options: {
    serverURI: string;
    port: number;
    clientId: string;
    username: string;
    password: string;
    setCleanSession: boolean;
    connectionTimeout: number;
    keepAliveInterval: number;
    setAutomaticReconnect: boolean;
    setLastWill?: {
      willTopic: string;
      willPayload: string;
      willQoS: number;
      setRetained: boolean;
    };
  }): Promise<any>;

  // Method to disconnect from the MQTT broker
  disconnect(): Promise<any>;

  // Method to subscribe to an MQTT topic
  subscribe(options: { topic: string; qos: number }): Promise<{ topic: string; qos: number }>;

  // Method to publish an MQTT message to a topic
  publish(options: { topic: string; payload: string; qos: number; retained: boolean }): Promise<{
    topic: string;
    payload: string;
    qos: number;
    retained: boolean;
    messageId: any;
  }>;

  // Method to add an event listener for the "onConnectionLost" event
  addListener(eventName: 'onConnectionLost', listener: onConnectionLostListener): Promise<PluginListenerHandle>;

  // Method to add an event listener for the "onConnectComplete" event
  addListener(eventName: 'onConnectComplete', listener: onConnectCompleteListener): Promise<PluginListenerHandle>;

  // Method to add an event listener for the "onMessageArrived" event
  addListener(eventName: 'onMessageArrived', listener: onMessageArrivedListener): Promise<PluginListenerHandle>;

  /**
   * Get the native Capacitor plugin version.
   *
   * On web, resolves with `{ version: 'web' }`.
   *
   * On a native binary built before this method existed (9.1.0), the call rejects with
   * code `UNIMPLEMENTED`: treat that as a plugin version older than 9.1.0.
   * A binary without this plugin also rejects with `UNIMPLEMENTED`, so check
   * `Capacitor.isPluginAvailable('MqttBridge')` first: when it returns `false`, the
   * binary has no plugin version and every MqttBridge method fails.
   *
   * @returns Promise that resolves with the plugin version
   * @since 9.1.0
   */
  getPluginVersion(): Promise<{ version: string }>;
}
