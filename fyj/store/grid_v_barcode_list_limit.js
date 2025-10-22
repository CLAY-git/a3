Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序列号', width:157, sortable:true}, field:{name:'v_barcode_list_limit__fyj_sn_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_barcode_list_limit__fyj_house_name',type:'string'}},
	{col:{header:'货品编码', width:137, sortable:true}, field:{name:'v_barcode_list_limit__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:185, sortable:true}, field:{name:'v_barcode_list_limit__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:165, sortable:true}, field:{name:'v_barcode_list_limit__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_barcode_list_limit__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:45, sortable:true}, field:{name:'v_barcode_list_limit__fyj_unit',type:'string'}},
	{col:{header:'批次号', width:100, sortable:true}, field:{name:'v_barcode_list_limit__fyj_batch_code',type:'string'}},
	{col:{header:'库位名称', width:134, sortable:true}, field:{name:'v_barcode_list_limit__fyj_location_name',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_barcode_list_limit__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_barcode_list_limit__fyj_invalid_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'v_barcode_list_limit__fyj_location_code',type:'string'}},
	{col:{header:'距离失效天数', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_barcode_list_limit__diff_date',type:'int'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_barcode_list_limit__fyj_list_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_barcode_list_limit'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}