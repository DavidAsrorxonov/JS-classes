class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }

    this.events.get(eventName).add(listener);

    return () => this.off(eventName, listener);
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);
    if (!listeners) return;

    listeners.delete(listener);

    if (listeners.size === 0) {
      this.events.delete(eventName);
    }
  }

  once(eventName, listener) {
    const unsubscribe = this.on(eventName, (...args) => {
      unsubscribe();
      listener(...args);
    });

    return unsubscribe;
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);
    if (!listeners) return;

    for (const listener of [...listeners]) {
      try {
        listener(...args);
      } catch (error) {
        console.error(`Error in listener for event "${eventName}":`, error);
      }
    }
  }

  clear(eventName) {
    if (eventName) {
      this.events.delete(eventName);
      return;
    }

    this.events.clear();
  }

  listenerCount(eventName) {
    return this.events.get(eventName)?.size ?? 0;
  }
}

const emitter = new EventEmitter();

const unsubscribe = emitter.on("user:login", (user) => {
  console.log("User logged in:", user.name);
});

emitter.emit("user:login", { id: 1, name: "David" });

console.log("Listeners:", emitter.listenerCount("user:login"));

unsubscribe();

emitter.emit("user:login", { id: 2, name: "Ali" });
