var storeNumrenderTask = function(val, metaData, record) {
     var fyj_borrow_id = record.get('fyj_product_return_det__fyj_src_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showProductBorrow( \''+ fyj_borrow_id +'\')">'+ val +'</a>';
     return html;
};

var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_product_return_det__fyj_return_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'14\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_return_det__fyj_src_code' ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'fyj_product_return__fyj_return_code') {
        cols[i].col.renderer = toOrder;
    }
}