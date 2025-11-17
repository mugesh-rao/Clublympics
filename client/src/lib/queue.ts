type Task<T> = () => Promise<T>;

/**
 * Simple async task queue to ensure sequential execution of background jobs
 * (e.g. OTP delivery). Tasks are enqueued and processed one after another.
 */
export class TaskQueue {
  private queue: Array<() => Promise<void>> = [];
  private processing = false;

  enqueue<T>(task: Task<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      const wrapped = async () => {
        try {
          const result = await task();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      };

      this.queue.push(wrapped);
      void this.process();
    });
  }

  private async process(): Promise<void> {
    if (this.processing) {
      return;
    }

    this.processing = true;
    while (this.queue.length > 0) {
      const task = this.queue.shift();
      if (!task) continue;
      try {
        await task();
      } catch (error) {
        // Errors are propagated to the task caller via the wrapped promise.
        console.error("[TaskQueue] Task failed:", error);
      }
    }
    this.processing = false;
  }
}

export const messageQueue = new TaskQueue();

export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

