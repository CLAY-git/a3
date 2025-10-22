config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_entrust_order_det__fyj_num'||e.field == 'fyj_entrust_order_det__fyj_price'||e.field == 'fyj_entrust_order_det__fyj_product_code'||e.field == 'fyj_entrust_order_det__fyj_product_name') {
            var fyj_num = e.record.get('fyj_entrust_order_det__fyj_num'); //入库数量
			var fyj_price = e.record.get('fyj_entrust_order_det__fyj_price'); //单价
			if (!fyj_num || fyj_num.length <= 0||parseFloat(fyj_num) <= 0) {
				e.record.set('fyj_entrust_order_det__fyj_num', '0');
				fyj_num = e.record.get('fyj_entrust_order_det__fyj_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_entrust_order_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_entrust_order_det__fyj_price'); //采购数量
			}
			e.record.set('fyj_entrust_order_det__fyj_not_num', fyj_num);
			e.record.set('fyj_entrust_order_det__fyj_money', parseFloat(fyj_num) * parseFloat(fyj_price));
        }
    });
    
    event.on('beforecreate', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var delivery_date =  pf.get('fyj_entrust_order__fyj_delivery_date');        
		if(delivery_date!=null||delivery_date.length>0){
            record.set('fyj_entrust_order_det__fyj_delivery_date', delivery_date);
        }
    });
};
