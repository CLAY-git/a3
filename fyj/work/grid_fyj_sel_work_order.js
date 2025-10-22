Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'生产单号', width:148, sortable:true}, field:{name:'fyj_work_order__fyj_work_code',type:'string'}},
	{col:{header:'货品编码', width:148, sortable:true}, field:{name:'fyj_work_order__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:168, sortable:true}, field:{name:'fyj_work_order__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:55, sortable:true}, field:{name:'fyj_work_order__fyj_unit',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_work_num',type:'float'}},
	{col:{header:'生产部门', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_product_dept',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_work_id',type:'string'}},
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_auditing',type:'string'}},
	{col:{header:'工单状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_work_state',type:'string'}},
	{col:{header:'工艺路线', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_route_name',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_is_plan',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_work_order'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}