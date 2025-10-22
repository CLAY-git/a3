Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'库存状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_store_state',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_code',type:'string'}},
	{col:{header:'单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_unit',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_size',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_barcode_list__fyj_store_num',type:'float'}},
	{col:{header:'批次号', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_barcode_list__fyj_invalid_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_location_name',type:'string'}},
	{col:{header:'序列号', width:266, sortable:true}, field:{name:'fyj_barcode_list__fyj_sn_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_house_name',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_house_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_location_id',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_store_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_barcode_list__fyj_list_id',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'fyj_barcode_list__fyj_product_type',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_barcode_list_entrust_mat_back'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ',';
        }
        var params = '';
        if (retData.destFunId == 'fyj_other_sn_entrust_nat_back') {
            params = 'funid=fyj_other_sn_entrust_nat_back&newkeyid=' + newkeyid + '&table=fyj_entrust_mat_back_det&main_id=fyj_back_id&pagetype=grid&eventcode=upSrcId';
            var hdcall = function (data) {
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