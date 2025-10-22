var storeNumrenderTask = function (val, metaData, record) {
    var fyj_borrow_id = record.get('fyj_product_return_det__fyj_src_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showProductBorrow( \'' + fyj_borrow_id + '\')">' + val + '</a>';
    return html;
};

// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_return_det__fyj_src_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}

config.eventcfg = {
    //查看条码
    show_code: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var src_id = records[0].get("fyj_product_return_det__fyj_det_id");
        var product_id = records[0].get('fyj_product_return_det__fyj_product_id');
        var location_id = records[0].get('fyj_product_return_det__fyj_location_id');
        var batch_code = records[0].get('fyj_product_return_det__fyj_batch_code');
        var fyj_use_sn = records[0].get('fyj_product_return_det__fyj_use_sn');
        var fyj_src_det_id = records[0].get('fyj_product_return_det__fyj_src_det_id');

        if (fyj_use_sn != '1') {
            JxHint.alert(jx.project.tip20); //此货品没有开启序列号管理，无序列号可查看"
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_product_return__fyj_auditing');
        var out_id = pform.get('fyj_product_return__fyj_return_id');
        var house_id = pform.get('fyj_product_return__fyj_house_id');
        window.main_id = out_id;
        window.auditing = auditing;
        window.src_id = src_id;
        window.fyj_borrow_det_id = fyj_src_det_id;
        window.product_id = product_id;
        window.location_id = location_id;
        window.house_id = house_id;
        window.batch_code = batch_code;
        window.grid = self.grid;
        window.fun_id = "fyj_product_return_det";
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
        var where_type = 'string';
        var where_value = src_id;
        //加载数据
        var hdcall = function (grid) {
            //设置外键值与目标功能ID
            grid.destGrid = self.grid;
            //删除GRID的自定义参数
            grid.on('beforedestroy', function (gp) {
                gp.destSrcdetId = null;
                delete gp.destSrcdetId;
                gp.destSrcId = null;
                delete gp.destSrcId;
                gp.destGrid = null;
                delete gp.destGrid;
                gp = null;
                return true;
            });
            //显示数据
            JxUtil.delay(500, function () {
                grid.fkValue = src_id;
                Jxstar.loadData(grid, {
                    where_sql: where_sql,
                    where_value: where_value,
                    where_type: where_type
                });
            });
        };

        //打开&显示序列号
        var define = Jxstar.findNode('fyj_order_sn_return');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    }
};

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    var form = JxUtil.getParentForm(grid);
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_product_return_det__fyj_return_num'||e.field == 'fyj_product_return_det__fyj_price') {
            var fyj_return_num = e.record.get('fyj_product_return_det__fyj_return_num'); //出库数量
			var fyj_price = e.record.get('fyj_product_return_det__fyj_price'); //单价
			if (!fyj_return_num || fyj_return_num.length <= 0||parseFloat(fyj_return_num) <= 0) {
				e.record.set('fyj_product_return_det__fyj_return_num', '0');
				fyj_return_num = e.record.get('fyj_product_return_det__fyj_return_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_product_return_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_product_return_det__fyj_price'); //采购数量
			}
            e.record.set('fyj_product_return_det__fyj_money', parseFloat(fyj_return_num) * parseFloat(fyj_price));
        }
    });
};
