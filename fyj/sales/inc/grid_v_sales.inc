var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_out_id = record.get('v_sales__fyj_out_id');
     var type = record.get('v_sales__account_type');
    if(type == '1'){
        type = '3';
    }else if(type == '2'){
        type = '4';
    }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showAllOrder( \''+type+'\',\''+fyj_out_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_sales__fyj_out_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}
}