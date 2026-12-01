/**
 * 冷凍智慧冰箱 - Google Sheets 互動資料庫 API (Google Apps Script)
 *
 * 綁定試算表 ID：1EL2sYqmObF9efewFsGQUhkz7bXmRGLG6sEeh9uEwvn4
 * Apps Script 專案 ID：1dCOm9W6YJ0QQg_39YABtjXbKs3LJLujvUaUrbE-rnsfV4rLHeV5yvlFl
 *
 * 部署方式：
 * 1. 將此程式完整貼入 Apps Script 的 Code.gs 並儲存 (Ctrl + S)
 * 2. 點右上角「部署」>「新增部署作業」
 * 3. 類型選擇「網頁應用程式」
 * 4. 執行身分：我
 * 5. 誰可以存取：所有人
 * 6. 部署完成後，複製「網頁應用程式網址 (https://script.google.com/macros/s/.../exec)」
 */

const SPREADSHEET_ID = '1EL2sYqmObF9efewFsGQUhkz7bXmRGLG6sEeh9uEwvn4';
const SHEET_NAME = 'food_items';
const HEADERS = [
  'id',
  'zone',
  'name',
  'tags',
  'quantity',
  'price',
  'expiry',
  'images',
  'created_at',
];
const MAX_CELL_CHARS = 49000; // Google Sheets 單格上限為 50,000 字元

/**
 * 取得或自動初始化 food_items 工作表
 */
function getOrInitSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    const firstSheet = ss.getSheets()[0];
    // 若預設第一個工作表完全空白，直接改名為 food_items 方便檢視
    if (firstSheet && firstSheet.getLastRow() === 0 && firstSheet.getLastColumn() === 0) {
      sheet = firstSheet;
      sheet.setName(SHEET_NAME);
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }

  // 若第一列沒有標題，自動寫入標題並設定格式
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#FEF3C7');
    headerRange.setFontColor('#78350F');
    sheet.setFrozenRows(1);
    // expiry 欄位設為純文字格式，避免日期被自動轉換格式
    sheet.getRange('G:G').setNumberFormat('@');
    sheet.getRange('A:A').setNumberFormat('@');
  }

  return { ss, sheet };
}

/**
 * 讀取標題列索引對照表（支援欄位順序調整）
 */
function getHeaderMap_(sheet) {
  const lastCol = Math.max(sheet.getLastColumn(), HEADERS.length);
  const headerRow = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  const map = {};
  headerRow.forEach(function (colName, idx) {
    const key = String(colName || '').trim().toLowerCase();
    if (key) {
      map[key] = idx;
    }
  });
  return map;
}

/**
 * 解析字串陣列（支援 JSON 陣列或逗號分隔，方便直接在試算表手動編輯）
 */
function parseStringArray_(raw) {
  if (Array.isArray(raw)) {
    return raw.map(function (v) { return String(v).trim(); }).filter(Boolean);
  }
  const str = String(raw || '').trim();
  if (!str) return [];
  if (str.charAt(0) === '[') {
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) {
        return parsed.map(function (v) { return String(v).trim(); }).filter(Boolean);
      }
    } catch (err) {
      // fallback 到逗號切割
    }
  }
  return str.split(/[,，、]/).map(function (s) { return s.trim(); }).filter(Boolean);
}

/**
 * 格式化日期欄位為 YYYY-MM-DD
 */
function formatExpiry_(raw, timeZone) {
  if (!raw) return '';
  if (Object.prototype.toString.call(raw) === '[object Date]' && !isNaN(raw.getTime())) {
    return Utilities.formatDate(raw, timeZone, 'yyyy-MM-dd');
  }
  const str = String(raw).trim();
  // 若是 ISO 字串則取前 10 碼
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10);
  }
  return str;
}

/**
 * 格式化 created_at 時間戳（毫秒）
 */
function parseCreatedAt_(raw) {
  if (typeof raw === 'number' && !isNaN(raw)) return raw;
  if (Object.prototype.toString.call(raw) === '[object Date]' && !isNaN(raw.getTime())) {
    return raw.getTime();
  }
  const num = Number(raw);
  return !isNaN(num) && num > 0 ? num : Date.now();
}

/**
 * 安全序列化陣列並檢查 Google Sheets 50,000 字元上限
 */
function safeSerializeImages_(images) {
  const arr = Array.isArray(images) ? images : [];
  const json = JSON.stringify(arr);
  if (json.length <= MAX_CELL_CHARS) {
    return { value: json, truncated: false };
  }
  // 若超過單格上限，嘗試只保留未超限的圖片
  const kept = [];
  for (var i = 0; i < arr.length; i++) {
    const candidate = JSON.stringify(kept.concat([arr[i]]));
    if (candidate.length <= MAX_CELL_CHARS) {
      kept.push(arr[i]);
    }
  }
  return { value: JSON.stringify(kept), truncated: true };
}

/**
 * 讀取所有食材清單
 */
function listFoodItems_() {
  const ctx = getOrInitSheet_();
  const sheet = ctx.sheet;
  const timeZone = ctx.ss.getSpreadsheetTimeZone();
  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return [];
  }

  const headerMap = getHeaderMap_(sheet);
  const lastCol = Math.max(sheet.getLastColumn(), HEADERS.length);
  const rows = sheet.getRange(2, 1, lastRow - 1, lastCol).getValues();

  const items = [];
  rows.forEach(function (row, idx) {
    const idVal = row[headerMap['id'] !== undefined ? headerMap['id'] : 0];
    const nameVal = row[headerMap['name'] !== undefined ? headerMap['name'] : 2];

    // 略過空白列
    if (!String(idVal || '').trim() && !String(nameVal || '').trim()) {
      return;
    }

    const rowNumber = idx + 2;
    const item = {
      id: String(idVal || '').trim() || ('sheet-row-' + rowNumber),
      zone: Number(row[headerMap['zone'] !== undefined ? headerMap['zone'] : 1]) || 0,
      name: String(nameVal || '').trim(),
      tags: parseStringArray_(row[headerMap['tags'] !== undefined ? headerMap['tags'] : 3]),
      quantity: Number(row[headerMap['quantity'] !== undefined ? headerMap['quantity'] : 4]) || 1,
      price: Number(row[headerMap['price'] !== undefined ? headerMap['price'] : 5]) || 0,
      expiry: formatExpiry_(row[headerMap['expiry'] !== undefined ? headerMap['expiry'] : 6], timeZone),
      images: parseStringArray_(row[headerMap['images'] !== undefined ? headerMap['images'] : 7]),
      createdAt: parseCreatedAt_(row[headerMap['created_at'] !== undefined ? headerMap['created_at'] : 8]),
    };

    items.push(item);
  });

  // 依建立時間由新到舊排序
  items.sort(function (a, b) {
    return b.createdAt - a.createdAt;
  });

  return items;
}

/**
 * 依 headerMap 建立一整列的陣列
 */
function buildRowArray_(headerMap, totalCols, itemObj) {
  const row = new Array(totalCols).fill('');
  const setCol = function (key, val) {
    if (headerMap[key] !== undefined) {
      row[headerMap[key]] = val;
    }
  };

  setCol('id', String(itemObj.id));
  setCol('zone', Number(itemObj.zone) || 0);
  setCol('name', String(itemObj.name || ''));
  setCol('tags', JSON.stringify(Array.isArray(itemObj.tags) ? itemObj.tags : []));
  setCol('quantity', Number(itemObj.quantity) || 1);
  setCol('price', Number(itemObj.price) || 0);
  setCol('expiry', String(itemObj.expiry || ''));
  setCol('images', itemObj.imagesSerialized || '[]');
  setCol('created_at', Number(itemObj.createdAt) || Date.now());

  return row;
}

/**
 * 依 id 尋找所在列號（找不到回傳 -1）
 */
function findRowById_(sheet, headerMap, id) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;
  const idCol = (headerMap['id'] !== undefined ? headerMap['id'] : 0) + 1;
  const idValues = sheet.getRange(2, idCol, lastRow - 1, 1).getValues();
  const target = String(id).trim();
  for (var i = 0; i < idValues.length; i++) {
    if (String(idValues[i][0] || '').trim() === target) {
      return i + 2;
    }
  }
  return -1;
}

/**
 * 新增或更新單筆食材
 */
function insertFoodItem_(payload) {
  const ctx = getOrInitSheet_();
  const sheet = ctx.sheet;
  const headerMap = getHeaderMap_(sheet);
  const totalCols = Math.max(sheet.getLastColumn(), HEADERS.length);

  const imgResult = safeSerializeImages_(payload.images);
  const newItem = {
    id: String(payload.id || Utilities.getUuid()),
    zone: Number(payload.zone) || 0,
    name: String(payload.name || '').trim(),
    tags: Array.isArray(payload.tags) ? payload.tags : parseStringArray_(payload.tags),
    quantity: Number(payload.quantity) || 1,
    price: Number(payload.price) || 0,
    expiry: String(payload.expiry || ''),
    images: imgResult.truncated ? parseStringArray_(imgResult.value) : (Array.isArray(payload.images) ? payload.images : []),
    imagesSerialized: imgResult.value,
    createdAt: Number(payload.createdAt || payload.created_at) || Date.now(),
  };

  const existingRow = findRowById_(sheet, headerMap, newItem.id);
  const rowArray = buildRowArray_(headerMap, totalCols, newItem);

  if (existingRow > 0) {
    sheet.getRange(existingRow, 1, 1, totalCols).setValues([rowArray]);
  } else {
    const targetRow = sheet.getLastRow() + 1;
    sheet.getRange(targetRow, 1, 1, totalCols).setValues([rowArray]);
    if (headerMap['id'] !== undefined) {
      sheet.getRange(targetRow, headerMap['id'] + 1).setNumberFormat('@');
    }
    if (headerMap['expiry'] !== undefined) {
      sheet.getRange(targetRow, headerMap['expiry'] + 1).setNumberFormat('@');
    }
  }

  return {
    item: {
      id: newItem.id,
      zone: newItem.zone,
      name: newItem.name,
      tags: newItem.tags,
      quantity: newItem.quantity,
      price: newItem.price,
      expiry: newItem.expiry,
      images: newItem.images,
      createdAt: newItem.createdAt,
    },
    imageTruncated: imgResult.truncated,
  };
}

/**
 * 更新既有食材（支援部分欄位更新）
 */
function updateFoodItem_(id, patch) {
  const ctx = getOrInitSheet_();
  const sheet = ctx.sheet;
  const timeZone = ctx.ss.getSpreadsheetTimeZone();
  const headerMap = getHeaderMap_(sheet);
  const totalCols = Math.max(sheet.getLastColumn(), HEADERS.length);

  const targetRow = findRowById_(sheet, headerMap, id);
  if (targetRow < 0) {
    return null;
  }

  const currentRow = sheet.getRange(targetRow, 1, 1, totalCols).getValues()[0];
  const current = {
    id: String(id),
    zone: Number(currentRow[headerMap['zone'] !== undefined ? headerMap['zone'] : 1]) || 0,
    name: String(currentRow[headerMap['name'] !== undefined ? headerMap['name'] : 2] || ''),
    tags: parseStringArray_(currentRow[headerMap['tags'] !== undefined ? headerMap['tags'] : 3]),
    quantity: Number(currentRow[headerMap['quantity'] !== undefined ? headerMap['quantity'] : 4]) || 1,
    price: Number(currentRow[headerMap['price'] !== undefined ? headerMap['price'] : 5]) || 0,
    expiry: formatExpiry_(currentRow[headerMap['expiry'] !== undefined ? headerMap['expiry'] : 6], timeZone),
    images: parseStringArray_(currentRow[headerMap['images'] !== undefined ? headerMap['images'] : 7]),
    createdAt: parseCreatedAt_(currentRow[headerMap['created_at'] !== undefined ? headerMap['created_at'] : 8]),
  };

  const mergedImages = patch.images !== undefined ? patch.images : current.images;
  const imgResult = safeSerializeImages_(mergedImages);

  const updated = {
    id: current.id,
    zone: patch.zone !== undefined ? Number(patch.zone) : current.zone,
    name: patch.name !== undefined ? String(patch.name).trim() : current.name,
    tags: patch.tags !== undefined ? (Array.isArray(patch.tags) ? patch.tags : parseStringArray_(patch.tags)) : current.tags,
    quantity: patch.quantity !== undefined ? Number(patch.quantity) : current.quantity,
    price: patch.price !== undefined ? Number(patch.price) : current.price,
    expiry: patch.expiry !== undefined ? String(patch.expiry) : current.expiry,
    images: imgResult.truncated ? parseStringArray_(imgResult.value) : (Array.isArray(mergedImages) ? mergedImages : []),
    imagesSerialized: imgResult.value,
    createdAt: current.createdAt,
  };

  const rowArray = buildRowArray_(headerMap, totalCols, updated);
  sheet.getRange(targetRow, 1, 1, totalCols).setValues([rowArray]);

  return {
    item: {
      id: updated.id,
      zone: updated.zone,
      name: updated.name,
      tags: updated.tags,
      quantity: updated.quantity,
      price: updated.price,
      expiry: updated.expiry,
      images: updated.images,
      createdAt: updated.createdAt,
    },
    imageTruncated: imgResult.truncated,
  };
}

/**
 * 刪除指定 id 的食材
 */
function deleteFoodItem_(id) {
  const ctx = getOrInitSheet_();
  const sheet = ctx.sheet;
  const headerMap = getHeaderMap_(sheet);
  const targetRow = findRowById_(sheet, headerMap, id);

  if (targetRow < 0) {
    return false;
  }

  sheet.deleteRow(targetRow);
  return true;
}

/**
 * 統一回傳 JSON
 */
function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET 請求入口：讀取所有食材（也可以直接用瀏覽器打開 /exec 網址測試連線）
 */
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'list';
    if (action === 'ping') {
      return jsonResponse_({ ok: true, message: 'Smart Fridge GAS API is running', sheet: SHEET_NAME });
    }
    const items = listFoodItems_();
    return jsonResponse_({
      ok: true,
      sheet: SHEET_NAME,
      count: items.length,
      items: items,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
}

/**
 * POST 請求入口：新增 / 更新 / 刪除食材
 * 前端建議使用 Content-Type: text/plain;charset=utf-8 傳送 JSON 字串，可避免 CORS 預檢問題
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const body = JSON.parse(rawBody);
    const action = body.action || '';

    if (action === 'list') {
      const items = listFoodItems_();
      return jsonResponse_({ ok: true, items: items });
    }

    if (action === 'insert') {
      if (!body.item || !body.item.name) {
        return jsonResponse_({ ok: false, error: 'Missing item or item.name' });
      }
      const res = insertFoodItem_(body.item);
      return jsonResponse_({
        ok: true,
        item: res.item,
        imageTruncated: res.imageTruncated,
      });
    }

    if (action === 'update') {
      if (!body.id) {
        return jsonResponse_({ ok: false, error: 'Missing id for update' });
      }
      const res = updateFoodItem_(body.id, body.patch || {});
      if (!res) {
        return jsonResponse_({ ok: false, error: 'Item not found: ' + body.id });
      }
      return jsonResponse_({
        ok: true,
        item: res.item,
        imageTruncated: res.imageTruncated,
      });
    }

    if (action === 'delete') {
      if (!body.id) {
        return jsonResponse_({ ok: false, error: 'Missing id for delete' });
      }
      const deleted = deleteFoodItem_(body.id);
      return jsonResponse_({
        ok: true,
        deleted: deleted,
        id: body.id,
      });
    }

    return jsonResponse_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}
