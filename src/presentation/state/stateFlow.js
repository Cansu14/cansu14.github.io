/** A small observable value, similar to Kotlin's StateFlow. */
export class StateFlow {
  #value;
  #listeners = new Set();

  constructor(initialValue) {
    this.#value = initialValue;
  }

  get value() {
    return this.#value;
  }

  set value(next) {
    this.#value = next;
    this.#listeners.forEach((listener) => listener(next));
  }

  collect(listener) {
    this.#listeners.add(listener);
    listener(this.#value);
    return () => this.#listeners.delete(listener);
  }
}
