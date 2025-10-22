var storeNumrenderTask = function(val, metaData, record) {
     var fyj_in_id = record.get('fyj_entrust_quality__fyj_in_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'12\',\''+fyj_in_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_entrust_quality__fyj_in_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}