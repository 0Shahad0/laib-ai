function doPost(e) {
 const out = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
 try {
 const b = JSON.parse(e.postData.contents);
 const props = PropertiesService.getScriptProperties();
 if (!props.getProperty('FEEDBACK_SECRET') || b.secret !== props.getProperty('FEEDBACK_SECRET')) return out({ok:false});
 if (!["LA'IB Move","LA'IB Classroom","LA'IB Explore","رفيق لَعِب الذكي","المنصة بشكل عام"].includes(b.category) || !Number.isInteger(b.rating) || b.rating < 1 || b.rating > 5 || !['نعم','إلى حد ما','لا'].includes(b.ease) || !['نعم','ربما','لا'].includes(b.recommend) || typeof b.note !== 'string' || b.note.length > 1000) return out({ok:false});
 const lock = LockService.getScriptLock(); lock.waitLock(10000);
 try {
 const sheet = SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getSheetByName('LAIB_App_Feedback');
 if (!sheet) return out({ok:false});
 const safe = s => /^[\s]*[=+\-@]/.test(s) ? "'" + s : s;
 sheet.appendRow([new Date(),b.category,b.rating,b.ease,b.recommend,safe(b.note)]);
 return out({ok:true});
 } finally { lock.releaseLock(); }
 } catch(err) { return out({ok:false}); }
}
