var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_entrust_in_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'25\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

var quality_click = function (val, metaData, record) {
    var fyj_quality_id = record.get('fyj_entrust_in_det__fyj_quality_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'4\',\'' + fyj_quality_id + '\')">' + val + '</a>';
    return html;
};


var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_entrust_in_det__fyj_in_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'5\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_entrust_in_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }  else if (cols[i].field.name == 'fyj_entrust_in_det__fyj_quality_code'){
        cols[i].col.renderer = quality_click;
    } else  if (cols[i].field.name == 'fyj_entrust_in__fyj_in_code') {
        cols[i].col.renderer = toOrder;
    }
}