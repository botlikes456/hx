# EventEmitter

ตัวส่งเหตุการณ์ pub/sub ขนาดเบาที่มีชนิด TypeScript ใช้ภายในระบบรีแอกทีฟ แต่ยังส่งออกเป็นยูทิลิตี้เดี่ยวด้วย

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

สมัครรับเหตุการณ์ คืน `this` สำหรับการต่อแบบลูกโซ่

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

ส่งเหตุการณ์ คืน `true` หากมีตัวรับฟัง มิฉะนั้น `false`

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

ลบตัวรับฟังที่ระบุ

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

ลงทะเบียนตัวรับฟังแบบครั้งเดียว ทำงานหนึ่งครั้งแล้วลบตัวเองอัตโนมัติ

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

ลบตัวรับฟังทั้งหมด หากไม่ระบุชื่อเหตุการณ์ จะล้างทุกอย่าง

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## ข้อยกเว้นในตัวรับฟัง

`emit` เรียกตัวรับฟังแบบซิงโครนัสและไม่ดักข้อยกเว้นของมัน ตัวรับฟังที่โยนข้อผิดพลาดจะส่งต่อข้อผิดพลาดและหยุดตัวรับฟังที่เหลือ ระบบรีแอกทีฟห่อการส่งเหตุการณ์ของตัวเองใน `try/catch` และบันทึกด้วย `console.error` ดังนั้นตัวรับฟังของรีแอกทีฟจึงถูกแยก — แต่ `EventEmitter` ดิบไม่ใช่

## ชนิด

```ts
type Listener = (...args: any[]) => void;
```

## รูปแบบ: การต่อแบบลูกโซ่

เมธอดแก้ไขทั้งหมดคืน `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## รูปแบบ: ใช้กับ Reactive

ระบบรีแอกทีฟใช้ `EventEmitter` ภายในสำหรับการกำหนดเส้นทางเหตุการณ์ตามพาธ คุณใช้มันแยกได้สำหรับความต้องการ pub/sub ใดก็ได้:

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
