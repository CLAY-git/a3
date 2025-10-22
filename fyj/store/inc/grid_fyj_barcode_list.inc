config.eventcfg = {
    //查看条码
    showwater: function(){
        var self = this;
		var records = self.grid.getSelectionModel().getSelections();
		if (!JxUtil.selectone(records)) return;
		
		var fyj_list_id = records[0].get('fyj_barcode_list__fyj_list_id');
		if (fyj_list_id.length == 0) {
			JxHint.alert(jx.sp.store_house001);//没有选择库存记录！
			return;
		}
		
		//过滤条件
		var where_sql = 'fyj_barcode_log.fyj_list_id=?';
		var where_type = 'string';
		var where_value = fyj_list_id;
		
		//加载数据
		var hdcall = function(grid) {
			//显示数据
			JxUtil.delay(500, function(){
				Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
			});
		};

		//显示数据
		var define = Jxstar.findNode('fyj_barcode_log');
		Jxstar.showData({
			filename: define.gridpage,
			title: define.nodetitle,
			width: 1280,
			height: 600,
			pagetype: 'grid',
			nodedefine: define,
			callback: hdcall
		});
    }
}

config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ',';
        }
        var params = '';
        if(retData.destFunId == 'fyj_order_sn'||retData.destFunId == 'fyj_order_sn_entrust_in'||retData.destFunId == 'fyj_order_sn_product_in'||retData.destFunId == 'fyj_order_sn_other_in'){
            var table = "";
            var main_id = "";
            if(retData.destFunId == 'fyj_order_sn'){
                table = "fyj_pur_in_det";
                main_id = "fyj_in_id";
            }else if(retData.destFunId == 'fyj_order_sn_entrust_in'){
                table = "fyj_entrust_in_det";
                main_id = "fyj_in_id";
            }else if(retData.destFunId == 'fyj_order_sn_product_in'){
                table = "fyj_product_in_det";
                main_id = "fyj_in_id";
            }else if(retData.destFunId == 'fyj_order_sn_other_in'){
                table = "fyj_other_in_det";
                main_id = "fyj_in_id";
            }
            params = 'funid='+retData.destFunId+'&newkeyid='+ newkeyid + '&table='+table+'&main_id='+main_id+'&pagetype=grid&eventcode=upSrcId';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
                var src_grid = window.grid;
                src_grid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};