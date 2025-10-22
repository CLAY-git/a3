config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_customer_id = pform.get('fyj_account_flow__fyj_customer_id');
		var fyj_flow_id = pform.get('fyj_account_flow__fyj_flow_id');
        var options = {
			whereSql: "v_sales_items.fyj_customer_id = ? and v_sales_items.fyj_need_flow = '1' and v_sales_items.fyj_det_id not in (select fyj_src_det_id from fyj_account_flow_ext_det where fyj_flow_id = ?)",
			whereValue: fyj_customer_id+";"+fyj_flow_id,
			whereType: 'string;string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('aftersave', function(e) {
        var params = "funid=fyj_account_flow_ext_det&eventcode=updateMainAccMoney&fyj_flow_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_account_flow__fyj_actually_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
    
    event.on('afterdelete', function(e) {
        var params = "funid=fyj_account_flow_ext_det&eventcode=updateMainAccMoney&fyj_flow_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_account_flow__fyj_actually_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
}

var storeNumrenderTask2 = function (val, metaData, record) {
    var fyj_out_id = record.get('fyj_account_flow_ext_det__fyj_src_id');
    var type = record.get('fyj_account_flow_ext_det__fyj_order_type');
    if (type == '1') {
        type = '3';
    } else if (type == '2') {
        type = '4';
    } else if (type == '2') {
        type = '17';
    }
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showAllOrder( \'' + type + '\',\'' + fyj_out_id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_account_flow_ext_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'3\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};



for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_account_flow_ext_det__fyj_src_code') {
        cols[i].col.renderer = storeNumrenderTask2;
    } else if (cols[i].field.name == 'fyj_account_flow_ext_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    } 
}
