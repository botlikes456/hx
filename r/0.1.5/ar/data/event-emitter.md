# EventEmitter

مُطلق أحداث (pub/sub) خفيف ومكتوب بأنواع TypeScript. يُستخدم داخلياً في النظام التفاعلي، لكنه يُصدَّر أيضاً كأداة مستقلة.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

اشترك في حدث. يُعيد `this` للتسلسل.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

أطلق حدثاً. يُعيد `true` إذا كان هناك مستمعون، و`false` بخلاف ذلك.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

أزل مستمعاً محدداً.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

سجّل مستمعاً يُنفَّذ مرة واحدة. يُنفَّذ مرة ثم يُزال تلقائياً.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

أزل جميع المستمعين. إذا لم يُمرَّر اسم حدث، يُمسح كل شيء.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## استثناءات المستمعين

يستدعي `emit` المستمعين بشكل متزامن ولا يلتقط استثناءاتهم. فالمستمع الذي يرمي استثناءً ينشر الخطأ ويقطع المستمعين المتبقين. يغلّف النظام التفاعلي إرساله الخاص داخل `try/catch` ويسجّل عبر `console.error`، لذا تُعزل مستمعات النظام التفاعلي — على عكس `EventEmitter` الخام.

## النوع

```ts
type Listener = (...args: any[]) => void;
```

## نمط: التسلسل

جميع طرق التعديل تُعيد `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## نمط: الاستخدام مع النظام التفاعلي

يستخدم النظام التفاعلي `EventEmitter` داخلياً لتوجيه الأحداث القائمة على المسارات. يمكنك استخدامه مستقلاً لأي احتياجات pub/sub:

```ts
class Store {
  private events = new EventEmitter();

  subscribe(listener: () => void) {
    return this.events.on('change', listener);
  }

  unsubscribe(listener: () => void) {
    this.events.off('change', listener);
  }

  protected notify() {
    this.events.emit('change');
  }
}
```
