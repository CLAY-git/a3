var storeNumrenderTask = function(val, metaData, record) {
     var fyj_batch_code = record.get('v_product_invalid__fyj_batch_code');
     var fyj_product_id = record.get('v_product_invalid__fyj_product_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showBatch( \''+ fyj_batch_code +'\',\''+fyj_product_id+'\')">'+ val +'</a>';
    console.log(html)
     return html;
};
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_product_invalid__fyj_batch_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}