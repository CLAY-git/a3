Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'批次号', width:135, sortable:true}, field:{name:'v_batch_all__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_batch_all__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_batch_all__fyj_invalid_date',type:'date'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_batch_all__fyj_store_num',type:'float'}},
	{col:{header:'货品编码', width:139, sortable:true}, field:{name:'v_batch_all__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:168, sortable:true}, field:{name:'v_batch_all__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:171, sortable:true}, field:{name:'v_batch_all__fyj_product_size',type:'string'}},
	{col:{header:'单位', width:45, sortable:true}, field:{name:'v_batch_all__fyj_unit',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_batch_all__fyj_house_name',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'v_batch_all__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:95, sortable:true}, field:{name:'v_batch_all__fyj_location_name',type:'string'}},
	{col:{header:'选择', width:100, sortable:true, hidden:true}, field:{name:'v_batch_all__do_check',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_batch_all__fyj_store_location_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_batch_all'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}