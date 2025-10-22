var storeNumrenderTask = function(val, metaData, record) {
     var fyj_quality_id = record.get('fyj_quality_log__fyj_quality_id');
     var fyj_log_type = record.get('fyj_quality_log__fyj_log_type');
     var type = '';
     if(fyj_log_type == '1'){
         type = '1';
     }else if(fyj_log_type == '2'){
         type = '2';
     }else if(fyj_log_type == '3'){
         type = '3';
     }else if(fyj_log_type == '4'){
         type = '5';
     }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \''+type+'\',\''+fyj_quality_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_quality_log__fyj_quality_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}