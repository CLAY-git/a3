config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_off_id = pform.get('fyj_expected_pay_off__fyj_off_id');
		var fyj_supplier_id = pform.get('fyj_expected_pay_off__fyj_supplier_id');
        var options = {
			whereSql: "v_pur_items.fyj_supplier_id = ? and v_pur_items.fyj_need_flow = '1' and v_pur_items.fyj_det_id not in (select fyj_src_det_id from fyj_expected_pay_off_ext_det where fyj_off_id = ?)",
			whereValue: fyj_supplier_id+";"+fyj_off_id,
			whereType: 'string;string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('aftersave', function(e) {
        var params = "funid=fyj_expected_pay_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_pay_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
    
    event.on('afterdelete', function(e) {
        var params = "funid=fyj_expected_pay_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_pay_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
}

var storeNumrenderTask2 = function (val, metaData, record) {
    var fyj_out_id = record.get('fyj_expected_pay_off_ext_det__fyj_src_id');
    var fyj_order_type = record.get('fyj_expected_pay_off_ext_det__fyj_order_type');
	var type = "";
    if (fyj_order_type == '1') {
        type = '1';
    } else if (fyj_order_type == '2') {
        type = '2';
    } else if (fyj_order_type == '4') {
        type = '5';
    }else if (fyj_order_type == '5') {
        type = '6';
    }else if (fyj_order_type == '6') {
        type = '9';
    }else if (fyj_order_type == '7') {
        type = '10';
    }
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'' + type + '\',\'' + fyj_out_id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_expected_pay_off_ext_det__fyj_order_id');
    var fyj_order_type = record.get('fyj_expected_pay_off_ext_det__fyj_order_type');
	var type = "";
	if(fyj_order_type == '1'||fyj_order_type == '2'){
		type = "1";
	}else if(fyj_order_type == '4'||fyj_order_type == '5'){
		type = "2";
	}else if(fyj_order_type == '6'||fyj_order_type == '7'){
		type = "3";
	}
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showPurEntrustOrder( \''+type+'\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_expected_pay_off_ext_det__fyj_src_code') {
        cols[i].col.renderer = storeNumrenderTask2;
    } else if (cols[i].field.name == 'fyj_expected_pay_off_ext_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
