'use client';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Defines the structure of all application-wide events and their payloads.
 * You can add more events as needed by extending this interface.
 */
export interface AppEvents {
  'permission-error': FirestorePermissionError;
}

// Generic callback type for handling event payloads
type Callback<T> = (payload: T) => void;

/**
 * Creates a strongly-typed event emitter for pub/sub communication.
 * This ensures payload types are enforced by TypeScript.
 */
function createEventEmitter<T extends Record<string, any>>() {
  // Stores arrays of callbacks for each event type
  const listeners: {
    [K in keyof T]?: Array<Callback<T[K]>>
  } = {};

  return {
    /**
     * Subscribes to a specific event with a callback.
     * @param eventName The name of the event to listen for.
     * @param callback The function to invoke when the event is emitted.
     */
    on<K extends keyof T>(eventName: K, callback: Callback<T[K]>) {
      if (!listeners[eventName]) {
        listeners[eventName] = [];
      }
      listeners[eventName]?.push(callback);
    },

    /**
     * Unsubscribes a callback from a specific event.
     * @param eventName The event to unsubscribe from.
     * @param callback The function to remove.
     */
    off<K extends keyof T>(eventName: K, callback: Callback<T[K]>) {
      if (!listeners[eventName]) return;
      listeners[eventName] = listeners[eventName]?.filter(cb => cb !== callback);
    },

    /**
     * Emits an event with its corresponding payload.
     * Calls all subscribed callbacks for the given event.
     * @param eventName The name of the event to emit.
     * @param payload The data to send to subscribers.
     */
    emit<K extends keyof T>(eventName: K, payload: T[K]) {
      if (!listeners[eventName]) return;
      listeners[eventName]?.forEach(cb => cb(payload));
    },
  };
}

// Create and export a singleton event emitter instance, typed with AppEvents
export const errorEmitter = createEventEmitter<AppEvents>();
