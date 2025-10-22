config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_customer_id = pform.get('fyj_expected_flow_off__fyj_customer_id');
		var fyj_off_id = pform.get('fyj_expected_flow_off__fyj_off_id');
        var options = {
			whereSql: "v_sales_items.fyj_customer_id = ? and v_sales_items.fyj_need_flow = '1' and v_sales_items.fyj_det_id not in (select fyj_src_det_id from fyj_expected_flow_off_ext_det where fyj_off_id = ?)",
			whereValue: fyj_customer_id+";"+fyj_off_id,
			whereType: 'string;string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('aftersave', function(e) {
        var params = "funid=fyj_expected_flow_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_flow_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
    
    event.on('afterdelete', function(e) {
        var params = "funid=fyj_expected_flow_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_flow_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
}