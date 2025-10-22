config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('beforeedit', function (e) {
        var fyj_process_type = e.record.get('fyj_base_process__fyj_process_type');
        if (e.field == 'fyj_base_process__fyj_is_wage' || e.field == 'fyj_base_process__fyj_wage_by' || e.field == 'fyj_base_process__fyj_wage_price' || e.field == 'fyj_base_process__fyj_bg_num') {
            if (fyj_process_type != '1') {
                return false;
            }
        }
        if (e.field == 'fyj_base_process__fyj_out_price' || e.field == 'fyj_base_process__fyj_supplier_name') {
            if (fyj_process_type != '2') {
                return false;
            }
        }
        var fyj_is_wage = e.record.get('fyj_base_process__fyj_is_wage');
        if (e.field == 'fyj_base_process__fyj_wage_by' || e.field == 'fyj_base_process__fyj_wage_price') {
            if (fyj_is_wage != '1') {
                return false;
            }
        }
    });
	
	grid.on('afteredit', function (e) {
        if (e.field == 'fyj_base_process__fyj_is_wage') {
			var fyj_is_wage = e.record.get('fyj_base_process__fyj_is_wage');
			if(fyj_is_wage == '1'){
				var fyj_wage_by = e.record.get('fyj_base_process__fyj_wage_by');
				if(!fyj_wage_by||fyj_wage_by.length<=0){
					e.record.set('fyj_base_process__fyj_wage_by','1');
				}
			}
        }
        
    });

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || Ext.isEmpty(retData.data) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if (retData.destFunId == 'fyj_work_order_process') {
            params = 'funid=fyj_work_order_process&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=impUpProcessData';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
                var mainform = JxUtil.getParentForm(retData.srcgrid);
                console.log(mainform)
            }
            Request.postRequest(params, hdcall);
        }else if(retData.destFunId == 'fyj_process_route_det'){
            params = 'funid=fyj_process_route_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=impUpProcessData';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};
