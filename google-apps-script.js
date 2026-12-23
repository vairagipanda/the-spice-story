/**
 * =====================================================
 *  THE SPICE STORY — Google Apps Script Backend v3
 * =====================================================
 *  ⚠️  IMPORTANT: After pasting, do:
 *  Deploy → Manage deployments → Edit → New version → Deploy
 *  (Keep the same URL — no Netlify changes needed)
 *
 *  ALL operations now use doGet (GET requests).
 *  This avoids the Apps Script POST redirect bug where
 *  POST bodies are lost on the 302 redirect.
 */

const SPREADSHEET_ID   = '1OSAg8e81p_vvBLMUjT4Hd8U2ZAXlDTBtYbhjQjRyQmI';
const ADMIN_PASSWORD   = 'SpiceStory@2024!';
const DRIVE_FOLDER_NAME = 'TSS Menu Photos';

// ── Sheet helpers ────────────────────────────────────────
function getSheet(name) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (name === 'Menu') {
      sheet.getRange(1,1,1,11).setValues([['id','name','category','description','price','originalPrice','imageUrl','isAvailable','isFeatured','isVeg','tags']]);
      sheet.getRange(2,1,6,11).setValues([
        ['1','Butter Chicken','Chicken','Tender chicken in a rich, creamy tomato-based sauce.',280,320,'/images/butter-chicken.jpg',true,true,false,'Bestseller,Must Try'],
        ['2','Chicken Biryani','Biryani','Fragrant basmati rice with juicy chicken and saffron.',260,'','/images/chicken-biryani.jpg',true,true,false,'Bestseller'],
        ['3','Daab Chingri','Seafood',"Bengal's crown jewel — prawns in fresh tender coconut.",450,'','/images/daab-chingri.jpg',true,true,false,'Chef Special,Signature'],
        ['4','Mutton Champaran','Mutton','Slow-cooked mutton in a sealed handi.',420,'','/images/mutton-champaran.jpg',true,true,false,'Chef Special'],
        ['5','Mutton Kalabhuna','Mutton','Dark, boldly spiced mutton bhuna.',400,'','/images/mutton-kalabhuna.jpg',true,false,false,'Spicy'],
        ['6','Shahi Paneer','Vegetarian','Cottage cheese in cream and cashew gravy.',240,'','/images/shahi-paneer.jpg',true,false,true,'Veg,Creamy'],
      ]);
    } else if (name === 'Discounts') {
      sheet.getRange(1,1,1,8).setValues([['id','code','discountType','discountValue','minOrderAmount','isActive','expiryDate','description']]);
      sheet.getRange(2,1,3,8).setValues([
        ['1','SPICE10','percentage',10,200,true,'','10% off above ₹200'],
        ['2','WELCOME20','percentage',20,300,true,'','20% off for new customers'],
        ['3','FLAT50','fixed',50,250,true,'','₹50 off above ₹250'],
      ]);
    }
  }
  return sheet;
}

function sheetToObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return [];
  const headers = data[0];
  return data.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });
}

function getDriveFolder() {
  const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function generateToken() {
  return Utilities.base64Encode(ADMIN_PASSWORD + 'tss2024' + new Date().toDateString()).substring(0, 32);
}

function validateToken(token) {
  return token === generateToken();
}

function ok(data) {
  return ContentService.createTextOutput(JSON.stringify({ success: true, ...data }))
    .setMimeType(ContentService.MimeType.JSON);
}

function err(msg) {
  return ContentService.createTextOutput(JSON.stringify({ success: false, error: msg }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── ALL operations handled in doGet ─────────────────────
function doGet(e) {
  const p = e.parameter;
  const action = p.action || '';

  try {
    // ── Public: get menu ──
    if (action === 'getMenu') {
      const items = sheetToObjects(getSheet('Menu')).map(i => ({
        ...i,
        price:         Number(i.price),
        originalPrice: i.originalPrice ? Number(i.originalPrice) : undefined,
        isAvailable:   i.isAvailable === true || String(i.isAvailable).toUpperCase() === 'TRUE',
        isFeatured:    i.isFeatured  === true || String(i.isFeatured).toUpperCase()  === 'TRUE',
        isVeg:         i.isVeg       === true || String(i.isVeg).toUpperCase()       === 'TRUE',
        tags:          i.tags ? String(i.tags).split(',').filter(Boolean) : [],
      }));
      return ok({ items });
    }

    // ── Public: validate discount ──
    if (action === 'validateDiscount') {
      const code = (p.code || '').toString().toUpperCase();
      const discounts = sheetToObjects(getSheet('Discounts'));
      const d = discounts.find(d =>
        String(d.code).toUpperCase() === code &&
        (d.isActive === true || String(d.isActive).toUpperCase() === 'TRUE') &&
        (!d.expiryDate || !String(d.expiryDate).trim() || new Date(d.expiryDate) >= new Date())
      );
      if (!d) return ok({ valid: false });
      return ok({ valid: true, discount: { ...d, discountValue: Number(d.discountValue), minOrderAmount: Number(d.minOrderAmount) } });
    }

    // ── Admin: login ──
    if (action === 'login') {
      if (p.password === ADMIN_PASSWORD) return ok({ token: generateToken() });
      return err('Wrong password');
    }

    // All other actions require valid token
    if (!validateToken(p.token)) return err('Unauthorized');

    // ── Admin: get discounts ──
    if (action === 'getDiscounts') {
      const discounts = sheetToObjects(getSheet('Discounts')).map(d => ({
        ...d,
        discountValue: Number(d.discountValue),
        minOrderAmount: Number(d.minOrderAmount),
        isActive: d.isActive === true || String(d.isActive).toUpperCase() === 'TRUE',
      }));
      return ok({ discounts });
    }

    // ── Admin: add/update/delete item ──
    if (action === 'addItem' || action === 'updateItem') {
      const item = JSON.parse(p.data || '{}');
      const sheet = getSheet('Menu');
      const row = [
        item.id, item.name, item.category, item.description,
        item.price, item.originalPrice || '',
        item.imageUrl || '', item.isAvailable, item.isFeatured, item.isVeg,
        (item.tags || []).join(',')
      ];
      if (action === 'addItem') {
        sheet.appendRow(row);
      } else {
        const data = sheet.getDataRange().getValues();
        for (let r = 1; r < data.length; r++) {
          if (String(data[r][0]) === String(item.id)) {
            sheet.getRange(r + 1, 1, 1, 11).setValues([row]);
            break;
          }
        }
      }
      return ok({});
    }

    if (action === 'deleteItem') {
      const sheet = getSheet('Menu');
      const data = sheet.getDataRange().getValues();
      for (let r = 1; r < data.length; r++) {
        if (String(data[r][0]) === String(p.id)) { sheet.deleteRow(r + 1); break; }
      }
      return ok({});
    }

    // ── Admin: add/update/delete discount ──
    if (action === 'addDiscount' || action === 'updateDiscount') {
      const d = JSON.parse(p.data || '{}');
      const sheet = getSheet('Discounts');
      const row = [d.id, d.code, d.discountType, d.discountValue, d.minOrderAmount, d.isActive, d.expiryDate || '', d.description || ''];
      if (action === 'addDiscount') {
        sheet.appendRow(row);
      } else {
        const data = sheet.getDataRange().getValues();
        for (let r = 1; r < data.length; r++) {
          if (String(data[r][0]) === String(d.id)) { sheet.getRange(r + 1, 1, 1, 8).setValues([row]); break; }
        }
      }
      return ok({});
    }

    if (action === 'deleteDiscount') {
      const sheet = getSheet('Discounts');
      const data = sheet.getDataRange().getValues();
      for (let r = 1; r < data.length; r++) {
        if (String(data[r][0]) === String(p.id)) { sheet.deleteRow(r + 1); break; }
      }
      return ok({});
    }

    // ── Admin: upload image to Drive ──
    if (action === 'uploadImage') {
      const { imageData, fileName, mimeType } = p;
      if (!imageData || !fileName) return err('Missing image data');
      const folder = getDriveFolder();
      const blob = Utilities.newBlob(Utilities.base64Decode(imageData), mimeType || 'image/jpeg', fileName);
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      const url = 'https://drive.google.com/uc?export=view&id=' + file.getId();
      return ok({ url, fileId: file.getId() });
    }

    return err('Unknown action: ' + action);
  } catch(e) {
    return err(e.toString());
  }
}

// doPost kept minimal (Apps Script may still call it in some flows)
function doPost(e) {
  return doGet(e);
}
