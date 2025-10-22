config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_process_entrust_order_det__fyj_num'||e.field == 'fyj_process_entrust_order_det__fyj_price') {
            var fyj_num = e.record.get('fyj_process_entrust_order_det__fyj_num'); //入库数量
			var fyj_price = e.record.get('fyj_process_entrust_order_det__fyj_price'); //单价
			if (!fyj_num || fyj_num.length <= 0||parseFloat(fyj_num) <= 0) {
				e.record.set('fyj_process_entrust_order_det__fyj_num', '0');
				fyj_num = e.record.get('fyj_process_entrust_order_det__fyj_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_process_entrust_order_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_process_entrust_order_det__fyj_price'); //采购数量
			}
			e.record.set('fyj_process_entrust_order_det__fyj_not_num', fyj_num);
			e.record.set('fyj_process_entrust_order_det__fyj_money', parseFloat(fyj_num) * parseFloat(fyj_price));
        }
    });
    
    event.on('beforecreate', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var delivery_date =  pf.get('fyj_process_entrust_order__fyj_delivery_date');        
		if(delivery_date!=null||delivery_date.length>0){
            record.set('fyj_process_entrust_order_det__fyj_delivery_date', delivery_date);
        }
    });
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_work_code = record.get('fyj_process_entrust_order_det__fyj_work_code');
    console.log(fyj_work_code);
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showWorkCode( \'1\',\'' + fyj_work_code + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_order_det__fyj_work_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}