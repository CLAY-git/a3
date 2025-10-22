var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_process_entrust_back_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'8\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};
var qualityClick = function (val, metaData, record) {
    var fyj_in_id = record.get('fyj_process_entrust_back_det__fyj_in_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'9\',\'' + fyj_in_id + '\')">' + val + '</a>';
    return html;
};

var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_process_entrust_back_det__fyj_back_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'10\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_in_code') {
        cols[i].col.renderer = qualityClick;
    }else  if (cols[i].field.name == 'fyj_process_entrust_back__fyj_back_code') {
        cols[i].col.renderer = toOrder;
    }
}