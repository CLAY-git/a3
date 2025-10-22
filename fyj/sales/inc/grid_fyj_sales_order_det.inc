config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_sales_order_det__fyj_order_num' || e.field == 'fyj_sales_order_det__fyj_price' || e.field == 'fyj_sales_order_det__fyj_product_code' || e.field == 'fyj_sales_order_det__fyj_product_name') {
            var fyj_order_num = e.record.get('fyj_sales_order_det__fyj_order_num'); //销售数量
            var fyj_price = e.record.get('fyj_sales_order_det__fyj_price'); //单价
			if (!fyj_order_num || fyj_order_num.length <= 0||parseFloat(fyj_order_num) <= 0) {
				e.record.set('fyj_sales_order_det__fyj_order_num', '0');
				fyj_in_num = e.record.get('fyj_sales_order_det__fyj_order_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_sales_order_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_sales_order_det__fyj_price'); //采购数量
			}
            e.record.set('fyj_sales_order_det__fyj_money', parseFloat(fyj_order_num) * parseFloat(fyj_price));
            e.record.set('fyj_sales_order_det__fyj_not_num', fyj_order_num);
            e.record.set('fyj_sales_order_det__fyj_yet_num', "0");
            e.record.set('fyj_sales_order_det__fyj_not_work_num', fyj_order_num);
            e.record.set('fyj_sales_order_det__fyj_yet_work_num', "0");
        }
    });

    event.on('beforecreate', function (ge) {
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var delivery_date = pf.get('fyj_sales_order__fyj_delivery_date');
        if (delivery_date != null || delivery_date.length > 0) {
            record.set('fyj_sales_order_det__fyj_delivery_date', delivery_date);
        }
    });
};
