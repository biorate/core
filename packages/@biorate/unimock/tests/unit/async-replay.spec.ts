import { describe, it, expect } from 'vitest';
import { mock, SnapshotStore, flushAllSnapshots } from '../../src';

// async-replay-returns: replay of calls whose original returned a promise must also
// return a promise (Promise.resolve / Promise.reject), so `.then` / `await` call sites
// behave identically in record and replay. Legacy entries without the `async` flag keep
// the synchronous replay behavior.

let liveCounter = 0;

class AxiosLike {
  static _fetch() {
    liveCounter += 1;
    return Promise.resolve({
      data: { receipts: [`LIVE-${liveCounter}`] },
      fromLive: true,
    });
  }

  static _fetchFailing() {
    return Promise.reject(new Error('async-boom'));
  }

  // Inherited static: wrapStaticMethods walks the parent chain, so this is the one
  // wrapped by mock(..., { statics: [['fetch', 'fetchFailing']] }) — mirrors
  // @biorate/axios's `public static fetch(options) { return this._fetch(options); }`.
  static fetch(options?: unknown) {
    return this._fetch(options);
  }

  static fetchFailing() {
    return this._fetchFailing();
  }
}

class ApiService extends AxiosLike {}

class SyncService {
  public compute(a: number): number {
    return a * 2;
  }
}

class AsyncService {
  public load(): Promise<{ value: string }> {
    return Promise.resolve({ value: 'recorded' });
  }

  public fail(): Promise<never> {
    return Promise.reject(new Error('method-boom'));
  }
}

class ConnService {
  public conn() {
    return { query: () => Promise.resolve({ rows: [1] }) };
  }
}

describe('async-replay-returns', () => {
  it('static: record → replay returns a promise resolving to the recorded result (.then works)', async () => {
    const prevMode = SnapshotStore.mode;
    try {
      SnapshotStore.setMode('record');
      const mocked = mock(ApiService, {
        importMeta: import.meta,
        statics: [['fetch']],
      });
      const recorded = await mocked.fetch({ a: 1 });
      expect(recorded.data.receipts).toEqual(['LIVE-1']);
      flushAllSnapshots();

      SnapshotStore.setMode('replay');
      const replayed = mocked.fetch({ a: 1 });
      // The core contract: replay returns a promise, so `.then` call sites work.
      expect(replayed).toBeInstanceOf(Promise);
      const viaThen = await new Promise<{ data: { receipts: string[] } }>(
        (resolve, reject) =>
          (replayed as Promise<{ data: { receipts: string[] } }>).then(resolve, reject),
      );
      expect(viaThen.data.receipts).toEqual(['LIVE-1']);
      expect(await mocked.fetch({ a: 1 })).toEqual(recorded);
    } finally {
      SnapshotStore.setMode(prevMode);
      flushAllSnapshots();
    }
  });

  it('static: recorded async error replays as a rejected promise', async () => {
    const prevMode = SnapshotStore.mode;
    try {
      SnapshotStore.setMode('record');
      const mocked = mock(ApiService, {
        importMeta: import.meta,
        snapshotDir: '/tmp/unimock-async-replay-errors',
        statics: [['fetchFailing']],
      });
      await expect(mocked.fetchFailing()).rejects.toThrow('async-boom');
      flushAllSnapshots();

      SnapshotStore.setMode('replay');
      const replayed = mocked.fetchFailing();
      expect(replayed).toBeInstanceOf(Promise);
      await expect(replayed).rejects.toThrow('async-boom');
    } finally {
      SnapshotStore.setMode(prevMode);
      flushAllSnapshots();
    }
  });

  it('prototype method: async fidelity; sync method stays synchronous', async () => {
    const prevMode = SnapshotStore.mode;
    try {
      SnapshotStore.setMode('record');
      const service = new (
        mock(AsyncService, { importMeta: import.meta }) as typeof AsyncService
      )();
      const syncMocked = new (
        mock(SyncService, {
          importMeta: import.meta,
          name: 'SyncServiceAR',
        }) as typeof SyncService
      )();
      expect(await service.load()).toEqual({ value: 'recorded' });
      expect(syncMocked.compute(21)).toBe(42);
      flushAllSnapshots();

      SnapshotStore.setMode('replay');
      expect(service.load()).toBeInstanceOf(Promise);
      expect(await service.load()).toEqual({ value: 'recorded' });
      // Sync contract preserved: no promise for sync methods.
      const syncReplayed = syncMocked.compute(21);
      expect(syncReplayed).not.toBeInstanceOf(Promise);
      expect(syncReplayed).toBe(42);
    } finally {
      SnapshotStore.setMode(prevMode);
      flushAllSnapshots();
    }
  });

  it('MockHandler: call branch replays async-faithfully; legacy entry stays synchronous', async () => {
    const prevMode = SnapshotStore.mode;
    try {
      SnapshotStore.setMode('record');
      const service = new (
        mock(ConnService, { importMeta: import.meta }) as typeof ConnService
      )();
      const conn = service.conn();
      expect(await conn.query()).toEqual({ rows: [1] });
      flushAllSnapshots();

      SnapshotStore.setMode('replay');
      const replayedConn = new (
        mock(ConnService, { importMeta: import.meta }) as typeof ConnService
      )().conn();
      const replayed = replayedConn.query();
      expect(replayed).toBeInstanceOf(Promise);
      expect(await replayed).toEqual({ rows: [1] });

      // Legacy compat: entries recorded WITHOUT the async flag (e.g. the sync
      // `compute` in the previous test, and all pre-change snapshots) keep
      // synchronous replay — asserted there via syncReplayed.
    } finally {
      SnapshotStore.setMode(prevMode);
      flushAllSnapshots();
    }
  });
});
