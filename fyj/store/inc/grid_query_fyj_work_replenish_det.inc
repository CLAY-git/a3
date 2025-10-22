var storeNumrenderTask = function (val, metaData, record) {
    var id = record.get('fyj_work_replenish__fyj_work_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'7\',\'' + id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask2 = function (val, metaData, record) {
    var id = record.get('fyj_work_replenish_det__fyj_apply_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'21\',\'' + id + '\')">' + val + '</a>';
    return html;
};

var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_work_replenish_det__fyj_replenish_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'17\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_replenish__fyj_work_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
     else if (cols[i].field.name == 'fyj_work_replenish_det__fyj_apply_code') {
        cols[i].col.renderer = storeNumrenderTask2;
    }else  if (cols[i].field.name == 'fyj_work_replenish__fyj_replenish_code') {
        cols[i].col.renderer = toOrder;
    }
}