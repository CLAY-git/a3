Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_store_state = Jxstar.findComboData('fyj_store_state');

	var cols = [
	{col:{header:'库存状态', width:77, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_store_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_store_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_store_state.length; i++) {
				if (Datafyj_store_state[i][0] == value)
					return Datafyj_store_state[i][1];
			}
		}}, field:{name:'fyj_barcode_list__fyj_store_state',type:'string'}},
	{col:{header:'序列号', width:161, sortable:true}, field:{name:'fyj_barcode_list__fyj_sn_code',type:'string'}},
	{col:{header:'货品编码', width:129, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:213, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:132, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_barcode_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:59, sortable:true}, field:{name:'fyj_barcode_list__fyj_unit',type:'string'}},
	{col:{header:'仓库', width:82, sortable:true}, field:{name:'fyj_barcode_list__fyj_house_name',type:'string'}},
	{col:{header:'库存数量', width:78, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_barcode_list__fyj_store_num',type:'float'}},
	{col:{header:'批次号', width:148, sortable:true}, field:{name:'fyj_barcode_list__fyj_batch_code',type:'string'}},
	{col:{header:'库位名称', width:164, sortable:true}, field:{name:'fyj_barcode_list__fyj_location_name',type:'string'}},
	{col:{header:'入库日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_in_date',type:'date'}},
	{col:{header:'出库日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_out_date',type:'date'}},
	{col:{header:'生产日期', width:106, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:107, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_invalid_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_location_code',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_store_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_list_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_location_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_house_id',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_type_code',type:'string'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_barcode',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_barcode_list__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_use_sn',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_type_id',type:'string'}},
	{col:{header:'借出明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_borrow_det_id',type:'string'}},
	{col:{header:'借出单号', width:100, sortable:true}, field:{name:'fyj_barcode_list__fyj_borrow_code',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_barcode_list'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}