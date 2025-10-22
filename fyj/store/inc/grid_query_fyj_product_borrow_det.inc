
var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_product_borrow_det__fyj_borrow_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'18\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
   if (cols[i].field.name == 'fyj_product_borrow__fyj_borrow_code') {
        cols[i].col.renderer = toOrder;
    }
}