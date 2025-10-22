config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_entrust_order_out_det__fyj_pick_num') {
			var fyj_pick_num = e.record.get('fyj_entrust_order_out_det__fyj_pick_num'); //单价
			if (!fyj_pick_num || fyj_pick_num.length <= 0||parseFloat(fyj_pick_num) <= 0) {
				e.record.set('fyj_entrust_order_out_det__fyj_pick_num', '0');
				fyj_pick_num = e.record.get('fyj_entrust_order_out_det__fyj_pick_num'); //采购数量
			}
			e.record.set('fyj_entrust_order_out_det__fyj_not_num', fyj_pick_num);
        }
    });
};
