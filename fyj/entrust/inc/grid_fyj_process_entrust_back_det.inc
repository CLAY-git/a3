config.eventcfg = {

    dataImportParam: function (srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_supplier_id = pform.get('fyj_process_entrust_back__fyj_supplier_id');
        options = {
            whereSql: 'fyj_process_entrust_in.fyj_supplier_id = ?',
            whereValue: fyj_supplier_id,
            whereType: 'string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_process_entrust_back_det__fyj_back_num' || e.field == 'fyj_process_entrust_back_det__fyj_price') {
            var fyj_in_num = e.record.get('fyj_process_entrust_back_det__fyj_back_num'); //入库数量
            var fyj_price = e.record.get('fyj_process_entrust_back_det__fyj_price'); //单价
			if (!fyj_in_num || fyj_in_num.length <= 0||parseFloat(fyj_in_num) <= 0) {
				e.record.set('fyj_process_entrust_back_det__fyj_back_num', '0');
				fyj_in_num = e.record.get('fyj_process_entrust_back_det__fyj_back_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_process_entrust_back_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_process_entrust_back_det__fyj_price'); //采购数量
			}
            e.record.set('fyj_process_entrust_back_det__fyj_money', parseFloat(fyj_in_num) * parseFloat(fyj_price));
        }
    });
};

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

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_in_code') {
        cols[i].col.renderer = qualityClick;
    }
}
