var storeNumrenderTask = function (val, metaData, record) {
    var id = record.get('fyj_work_replenish_back__fyj_work_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'7\',\'' + id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_replenish_back__fyj_work_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}