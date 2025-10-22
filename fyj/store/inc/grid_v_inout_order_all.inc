var storeNumrenderTask = function(val, metaData, record) {
     var order_type = record.get('v_inout_order_all__order_type');
     var main_id = record.get('v_inout_order_all__main_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showAllOrder( \''+ order_type +'\',\''+main_id+'\')">'+ val +'</a>';
     return html;
};

 var storeNumrenderTask2 = function(val, metaData, record) {
     var order_type = record.get('v_inout_order_all__order_type');
     var fyj_order_id = record.get('v_inout_order_all__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \''+ order_type +'\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

 var storeNumrenderTask3 = function(val, metaData, record) {
     var order_type = record.get('v_inout_order_all__order_type');
     var fyj_src_type = '';
     if(order_type == '17'){
         fyj_src_type = '5';
     }else if(order_type == '18'){
         fyj_src_type = '2';
     }else if(order_type == '19'){
         fyj_src_type = '3';
     }else if(order_type == '20'){
         fyj_src_type = '4';
     }else if(order_type == '21'){
         fyj_src_type = '1';
     }else if(order_type == '24'){
         fyj_src_type = '6';
     }else if(order_type == '23'){
         fyj_src_type = '99';
     }
     var fyj_src_out_id = record.get('v_inout_order_all__fyj_src_out_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+ fyj_src_out_id +'\',\''+fyj_src_type+'\')">'+ val +'</a>';
     return html;
};

/*var storeNumrenderTask4 = function(val, metaData, record) {
     var order_type = record.get('v_inout_order_all__order_type');
     var fyj_src_type = '';
     if(order_type == '25'){
         fyj_src_type = '12';
     }else if(order_type == '26'){
         fyj_src_type = '15';
     }else if(order_type == '27'){
         fyj_src_type = '16';
     }else if(order_type == '28'){
         fyj_src_type = '17';
     }
     var fyj_src_out_id = record.get('v_inout_order_all__fyj_src_out_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \''+ fyj_src_type +'\',\''+fyj_src_out_id+'\')">'+ val +'</a>';
     return html;
};*/

// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_inout_order_all__main_code' ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'v_inout_order_all__fyj_order_code' ) {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'v_inout_order_all__fyj_src_out_code' ) {
	   cols[i].col.renderer = storeNumrenderTask3;
	}
}
