var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_work_pick_back_det__fyj_back_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'13\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
      if (cols[i].field.name == 'fyj_work_pick_back__fyj_back_code') {
        cols[i].col.renderer = toOrder;
    }
}