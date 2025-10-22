Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'工艺编号', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_route_code',type:'string'}},
	{col:{header:'工艺名称', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_route_name',type:'string'}},
	{col:{header:'加工顺序', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_process_route_imp__fyj_seq_no',type:'int'}},
	{col:{header:'工序编码', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_process_code',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_process_name',type:'string'}},
	{col:{header:'工艺要求', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_process_ask',type:'string'}},
	{col:{header:'加工方式', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_process_type',type:'string'}},
	{col:{header:'是否计件', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_is_wage',type:'string'}},
	{col:{header:'计件依据', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_wage_by',type:'string'}},
	{col:{header:'计件工价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_route_imp__fyj_wage_price',type:'float'}},
	{col:{header:'委外单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_route_imp__fyj_out_price',type:'float'}},
	{col:{header:'默认报工数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_route_imp__fyj_bg_num',type:'float'}},
	{col:{header:'默认供应商编码', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_supplier_code',type:'string'}},
	{col:{header:'默认供应商', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_supplier_name',type:'string'}},
	{col:{header:'是否质检', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_is_quality',type:'string'}},
	{col:{header:'质检方案编码', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_quality_casecode',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_process_route_imp__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_process_route_imp__fyj_imp_id',type:'string'}},
	{col:{header:'默认供应商id', width:100, sortable:true, colindex:10000}, field:{name:'fyj_process_route_imp__fyj_supplier_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_process_route_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}