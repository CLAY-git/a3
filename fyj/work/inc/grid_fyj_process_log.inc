var storeNumrenderTask = function(val, metaData, record) {
     var fyj_work_id = record.get('fyj_process_log__fyj_work_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'7\',\''+fyj_work_id+'\')">'+ val +'</a>';
     return html;
};

var reportClick = function(val, metaData, record) {
     var fyj_report_id = record.get('fyj_process_log__fyj_report_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'11\',\''+fyj_report_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_log__fyj_work_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
    if (cols[i].field.name == 'fyj_process_log__fyj_report_code') {
	   cols[i].col.renderer = reportClick;
	}
}