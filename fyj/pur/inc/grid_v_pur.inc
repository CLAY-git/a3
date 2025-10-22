var storeNumrenderTask = function(val, metaData, record) {
     var fyj_in_id = record.get('v_pur__fyj_in_id');
     var order_type = record.get('v_pur__account_type');
     var type = '';
     if(order_type == '1'){
         type = '14';
     }else if (order_type == '2'){
         type = '19';
     }else if (order_type == '3'){
         type = '12';
     }else if (order_type == '4'){
         type = '15';
     }else if (order_type == '5'){
         type = '13';
     }else if (order_type == '6'){
         type = '20';
     }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \''+type+'\',\''+fyj_in_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_pur__fyj_in_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}