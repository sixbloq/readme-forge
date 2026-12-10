/* README FORGE ── ZIP mínimo (método store, sin compresión) */
(function (global) {
  "use strict";

  function crc32(data) {
    let table = crc32.table;
    if (!table) {
      table = crc32.table = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
      }
    }
    let crc = -1;
    for (let i = 0; i < data.length; i++) crc = (crc >>> 8) ^ table[(crc ^ data[i]) & 0xff];
    return (crc ^ -1) >>> 0;
  }

  function makeZip(files) {
    const encoder = new TextEncoder();
    const entries = files.map((file) => ({
      name: encoder.encode(file.name),
      data: encoder.encode(file.text),
    }));
    const chunks = [];
    const central = [];
    let offset = 0;
    for (const entry of entries) {
      const crc = crc32(entry.data);
      const local = new Uint8Array(30 + entry.name.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(12, 0x21, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, entry.data.length, true);
      lv.setUint32(22, entry.data.length, true);
      lv.setUint16(26, entry.name.length, true);
      local.set(entry.name, 30);
      chunks.push(local, entry.data);

      const dir = new Uint8Array(46 + entry.name.length);
      const cv = new DataView(dir.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(14, 0x21, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, entry.data.length, true);
      cv.setUint32(24, entry.data.length, true);
      cv.setUint16(28, entry.name.length, true);
      cv.setUint32(42, offset, true);
      dir.set(entry.name, 46);
      central.push(dir);
      offset += local.length + entry.data.length;
    }
    const centralSize = central.reduce((sum, item) => sum + item.length, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob([...chunks, ...central, end], { type: "application/zip" });
  }

  global.RFZip = { crc32, makeZip };
})(typeof window !== "undefined" ? window : globalThis);
