Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'物料编码', width:137, sortable:true}, field:{name:'fyj_material_total__fyj_product_code',type:'string'}},
	{col:{header:'物料名称', width:170, sortable:true}, field:{name:'fyj_material_total__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:163, sortable:true}, field:{name:'fyj_material_total__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:133, sortable:true}, field:{name:'fyj_material_total__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:44, sortable:true}, field:{name:'fyj_material_total__fyj_unit',type:'string'}},
	{col:{header:'需求数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_total__fyj_need_num',type:'float'}},
	{col:{header:'计划单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_total__fyj_plan_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_total__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_total__fyj_total_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_material_total'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}